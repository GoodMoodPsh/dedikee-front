import { CommonModule } from '@angular/common';
import { HttpErrorResponse, HttpStatusCode } from '@angular/common/http';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  DOCUMENT,
  inject,
  input,
  InputSignal,
  linkedSignal,
  OnDestroy,
  OnInit,
  signal,
  Signal,
  WritableSignal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { filter, pairwise } from 'rxjs';
import { DEDICATION_PRICES } from '../../constants/dedications';
import {
  DEDICATION_TYPE_LABEL_VALUES,
  RECIPIENT_LABEL_VALUES,
} from '../../constants/label-values';
import {
  updateValidators,
  valueChangesWithInitial,
} from '../../functions/form';
import {
  CreateDedicationPayload,
  CreateDedicationPayloadRecipient,
  CreateDedicationPayloadSubType,
  CreateDedicationPayloadType,
  CreateOrderItemPayloadType,
  Dedication,
  DedicationPrice,
  DedicationRecipient,
  DedicationSubType,
  DedicationType,
  OrderItem,
} from '../../models/api';
import { LabelValue } from '../../models/label-value';
import { NewsletterService } from '../../services/newsletter.service';
import { OrderService } from '../../services/order.service';
import { DedikeeWarningComponent } from '../dedikee-warning/dedikee-warning.component';
import { DropdownComponent } from '../dropdown/dropdown.component';
import { EmoLabelComponent } from '../emo-label/emo-label.component';
import { FormLabelComponent } from '../form-label/form-label.component';
import { SubmittableInputComponent } from '../submittable-input/submittable-input.component';
import { BasketSvgComponent } from '../svg/basket-svg.component';
import { TextareaComponent } from '../textarea/textarea.component';

interface DedicationForm {
  type: FormControl<DedicationType | null>;
  subType: FormControl<DedicationSubType | null>;
  recipient: FormControl<DedicationRecipient | null>;
  from: FormControl<string | null>;
  to: FormControl<string | null>;
  complementaryInformation: FormControl<string | null>;
  cgv: FormControl<boolean | null>;
  convention: FormControl<boolean | null>;
  customization: FormControl<boolean | null>;
  age: FormControl<number | null>;
}

const GOOD_NEWS_SUB_TYPES_LABEL_VALUES: LabelValue[] = [
  { value: DedicationSubType.futureParent, emoLabel: 'futureParent' },
  { value: DedicationSubType.boyGenderReveal, emoLabel: 'boyGenderReveal' },
  { value: DedicationSubType.girlGenderReveal, emoLabel: 'girlGenderReveal' },
  { value: DedicationSubType.passedTests, emoLabel: 'passedTests' },
  { value: DedicationSubType.proposal, emoLabel: 'proposal' },
];

const ADVICE_SUB_TYPES_LABEL_VALUES: LabelValue[] = [
  { value: DedicationSubType.artisticCareer, emoLabel: 'artisticCareer' },
  { value: DedicationSubType.sport, emoLabel: 'sport' },
];

const ENCOURAGEMENT_SUB_TYPES_LABEL_VALUES: LabelValue[] = [
  {
    value: DedicationSubType.personalDevelopment,
    emoLabel: 'personalDevelopment',
  },
  { value: DedicationSubType.career, emoLabel: 'career' },
];

const SUB_TYPES_LABEL_VALUES_BY_TYPE: Record<string, LabelValue[]> = {
  [DedicationType.goodNews]: GOOD_NEWS_SUB_TYPES_LABEL_VALUES,
  [DedicationType.advice]: ADVICE_SUB_TYPES_LABEL_VALUES,
  [DedicationType.encouragement]: ENCOURAGEMENT_SUB_TYPES_LABEL_VALUES,
};

@Component({
  selector: 'app-my-dedication',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    BasketSvgComponent,
    FormLabelComponent,
    DropdownComponent,
    TextareaComponent,
    EmoLabelComponent,
    DedikeeWarningComponent,
    RouterLink,
    SubmittableInputComponent,
  ],
  templateUrl: './my-dedication.component.html',
  styleUrl: './my-dedication.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MyDedicationComponent implements OnInit, OnDestroy {
  private fb = inject(FormBuilder);
  private destroyRef = inject(DestroyRef);
  private router = inject(Router);
  private document = inject(DOCUMENT);
  private toastrService = inject(ToastrService);
  private orderService = inject(OrderService);
  private newsletterService = inject(NewsletterService);

  orderItem: InputSignal<OrderItem | undefined> = input();
  areDedicationsAvailable: InputSignal<boolean> = input(true, {
    transform: (v) => (v === undefined ? true : v),
  });
  canAddDedication = linkedSignal(() => this.areDedicationsAvailable());

  form: FormGroup<DedicationForm> = this.fb.group({
    type: [null as unknown as DedicationType, Validators.required],
    subType: [null as unknown as DedicationSubType],
    recipient: [DedicationRecipient.relative, Validators.required],
    from: ['', Validators.required],
    to: ['', Validators.required],
    complementaryInformation: [''],
    age: [null as unknown as number, [ageValidator]],
    cgv: [false, Validators.requiredTrue],
    convention: [false, Validators.requiredTrue],
    customization: [false],
  });
  notifyMeFormControl = this.fb.control('', [
    Validators.required,
    Validators.email,
  ]);

  isForRelative: WritableSignal<boolean | undefined> = signal(false);
  isBirthday: WritableSignal<boolean | undefined> = signal(false);
  isSubmittingNotifyMe: WritableSignal<boolean> = signal(false);

  typeOptions: Signal<LabelValue[]> = signal(DEDICATION_TYPE_LABEL_VALUES);
  recipientOptions: Signal<LabelValue<DedicationRecipient>[]> = signal(
    RECIPIENT_LABEL_VALUES
  );

  dedicationPrice: WritableSignal<DedicationPrice> = signal(
    DedicationPrice.standard
  );
  price = computed(() => DEDICATION_PRICES[this.dedicationPrice()]);
  customizationPrice: Signal<number> = signal(
    DEDICATION_PRICES[DedicationPrice.withOptions] -
      DEDICATION_PRICES[DedicationPrice.standard]
  );
  subTypeOptions: WritableSignal<LabelValue[]> = signal([]);

  ngOnInit(): void {
    this.document.body.classList.add('bg-smoke');

    const orderItem = this.orderItem();

    if (orderItem) {
      const { type, subType, from, to, complementaryInformation, price, age } =
        orderItem.dedication as Dedication;

      this.isBirthday.set(type === DedicationType.birthday);

      this.form.patchValue({
        type,
        subType,
        recipient: from ? DedicationRecipient.relative : DedicationRecipient.me,
        from,
        to,
        complementaryInformation,
        customization: price === DedicationPrice.withOptions,
        age,
      });
    }

    valueChangesWithInitial(this.form.controls.recipient)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((recipient) => {
        const isForRelative = recipient === DedicationRecipient.relative;
        const fromValidators = isForRelative ? [Validators.required] : [];

        if (!isForRelative) {
          this.form.controls.from.reset();
        }

        updateValidators(this.form.controls.from, fromValidators);
        this.isForRelative.set(isForRelative);
      });

    valueChangesWithInitial(this.form.controls.customization)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((isCustomizationEnabled) => {
        const price = isCustomizationEnabled
          ? DedicationPrice.withOptions
          : DedicationPrice.standard;

        if (!isCustomizationEnabled && !this.form.controls.subType.value) {
          this.form.controls.complementaryInformation.reset();
        }

        this.setComplementaryInformationValidators(
          isCustomizationEnabled as boolean
        );
        this.dedicationPrice.set(price);
      });

    valueChangesWithInitial(this.form.controls.type)
      .pipe(
        pairwise(),
        filter((values) => values.includes(DedicationType.birthday)),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe(([, type]) => {
        const isBirthday = type === DedicationType.birthday;

        if (!isBirthday) {
          this.form.controls.age.reset();
        }

        this.isBirthday.set(isBirthday);
      });

    valueChangesWithInitial(this.form.controls.type)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((type) => {
        const subTypeLabelValues =
          SUB_TYPES_LABEL_VALUES_BY_TYPE[type as string] || [];
        const subTypeValidators = subTypeLabelValues.length
          ? [Validators.required]
          : [];

        this.subTypeOptions.set(subTypeLabelValues);

        if (
          !subTypeLabelValues.find(
            (subTypeLabelValue) =>
              subTypeLabelValue.value === this.form.controls.subType.value
          )
        ) {
          this.form.controls.subType.reset();
        }
        updateValidators(this.form.controls.subType, subTypeValidators);

        if (subTypeLabelValues.length) {
          this.dedicationPrice.set(DedicationPrice.premium);
          this.setComplementaryInformationValidators(true);
        } else {
          this.dedicationPrice.set(DedicationPrice.standard);

          if (this.form.controls.complementaryInformation.value) {
            this.form.controls.customization.setValue(true);
          } else {
            this.setComplementaryInformationValidators(false);
          }
        }
      });
  }

  async onSubmit(): Promise<void> {
    const {
      type,
      recipient,
      from,
      to,
      complementaryInformation,
      age,
      subType,
    } = this.form.value;
      const userId = localStorage.getItem('userId');
    const dedication = {
      appUserId: userId,
      type: type as unknown as CreateDedicationPayloadType,
      subType: subType as unknown as CreateDedicationPayloadSubType,
      recipient: recipient as unknown as CreateDedicationPayloadRecipient,
      from,
      to,
      complementaryInformation,
      price: this.dedicationPrice(),
      age,
    } as CreateDedicationPayload;

    const orderItem = {
      id: this.orderItem()?.id ?? '',
      type: CreateOrderItemPayloadType.dedication,
      quantity: 1,
      dedication,
    };

    try {
      this.orderService.clearTemporaryOrderItem();
      await this.orderService.putItemIntoOrder(orderItem);

      this.form.reset({
        recipient: DedicationRecipient.relative,
      });
      this.router.navigate(['ma-dedikee']);
      this.toastrService.success(
        '',
        'Votre dedikee a bien été ajoutée au panier'
      );
    } catch (e) {
      if (e instanceof HttpErrorResponse && e.status === 409) {
        this.orderService.storeTemporaryOrderItem(orderItem);
        this.canAddDedication.set(false);
        this.document.querySelector('#my-dedication-form')?.scrollIntoView();
        // this.router.navigate(['ma-dedikee']);
        // TODO: fix scroll issue
      }

      this.toastrService.error(
        'Désolé, nous ne pouvons pas ajouter de Dedikee à votre panier. Veuillez réessayer ultérieurement ou demandez une alerte.',
        'IL SEMBLERAIT QU’IL N’Y AI PLUS DE STOCK DE DEDIKEE ENTRE TEMPS.',
        { timeOut: 10_000 }
      );
    }
  }

  async notifyMe(): Promise<void> {
    this.isSubmittingNotifyMe.set(true);
    try {
      await this.newsletterService.subscribeToDedikeeStock(
        this.notifyMeFormControl.value as string
      );
      this.notifyMeFormControl.reset();
      this.toastrService.show(
        'Tu seras informé(e) dès que les DEDIKEE seront à nouveau disponibles ',
        'À BIENTÔT !'
      );
    } catch (e) {
      let title = 'Impossible de te prévenir';
      let message = 'Une erreur est survenue !';

      if (e instanceof HttpErrorResponse) {
        if (e.status === HttpStatusCode.Conflict) {
          title = `Impossible de t'enregistrer`;
          message = 'Tu as déjà demandé à être prévenu(e) !';
        } else if (e.status === HttpStatusCode.BadRequest) {
          message = 'Entre une adresse mail valide !';
        }
      }

      this.toastrService.error(message, title);
    } finally {
      this.isSubmittingNotifyMe.set(false);
    }
  }

  ngOnDestroy() {
    this.document.body.classList.remove('bg-smoke');
  }

  private setComplementaryInformationValidators(isDisplayed: boolean): void {
    const complementaryInformationValidators = isDisplayed
      ? [Validators.required, Validators.maxLength(150)]
      : [];

    updateValidators(
      this.form.controls.complementaryInformation,
      complementaryInformationValidators
    );
  }
}

const ageValidator: ValidatorFn = (control) => {
  const { value } = control;

  if (!value && value !== 0) {
    return null;
  }

  if (!Number.isFinite(value)) {
    return { nan: true };
  }

  if (value <= 0) {
    return { negative: true };
  }

  return Number.isInteger(value) ? null : { nonInteger: true };
};
