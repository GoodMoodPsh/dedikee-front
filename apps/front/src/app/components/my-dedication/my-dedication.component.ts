import { CommonModule, DOCUMENT } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  inject,
  input,
  InputSignal,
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
import { BasketService } from '../../services/basket.service';
import { OrderService } from '../../services/order.service';
import { DedikeeWarningComponent } from '../dedikee-warning/dedikee-warning.component';
import { DropdownComponent } from '../dropdown/dropdown.component';
import { EmoLabelComponent } from '../emo-label/emo-label.component';
import { FormLabelComponent } from '../form-label/form-label.component';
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
  ],
  templateUrl: './my-dedication.component.html',
  styleUrl: './my-dedication.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MyDedicationComponent implements OnInit, OnDestroy {
  private fb: FormBuilder = inject(FormBuilder);
  private destroyRef = inject(DestroyRef);
  private basketService: BasketService = inject(BasketService);
  private router: Router = inject(Router);
  private document = inject(DOCUMENT);
  private toastrService = inject(ToastrService);
  private orderService: OrderService = inject(OrderService);

  orderItem: InputSignal<OrderItem | undefined> = input();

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

  isForRelative: WritableSignal<boolean | undefined> = signal(false);
  isBirthday: WritableSignal<boolean | undefined> = signal(false);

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
    const dedication = {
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

    await this.orderService.putItemIntoOrder(orderItem);

    this.form.reset({
      recipient: DedicationRecipient.relative,
    });
    this.router.navigate(['ma-dedikee']);
    this.toastrService.success(
      '',
      'Votre dedikee a bien été ajoutée au panier'
    );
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
