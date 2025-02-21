import { CommonModule, DOCUMENT, formatDate } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  inject,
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
import { Router } from '@angular/router';
import { nanoid } from 'nanoid';
import { ToastrService } from 'ngx-toastr';
import { filter, pairwise } from 'rxjs';
import {
  updateValidators,
  valueChangesWithInitial,
} from '../../functions/form';
import {
  Dedication,
  DedicationRecipient,
  DedicationSubType,
  DedicationType,
} from '../../models/dedication';
import { LabelValue } from '../../models/label-value';
import { BasketService } from '../../services/basket.service';
import { DatePickerComponent } from '../date-picker/date-picker.component';
import { DropdownComponent } from '../dropdown/dropdown.component';
import { EmoLabelComponent } from '../emo-label/emo-label.component';
import { FormLabelComponent } from '../form-label/form-label.component';
import { BasketSvgComponent } from '../svg/basket-svg.component';
import { TextareaComponent } from '../textarea/textarea.component';

interface DedicationForm {
  type: FormControl<DedicationType>;
  subType: FormControl<DedicationSubType>;
  recipient: FormControl<DedicationRecipient>;
  from: FormControl<string>;
  to: FormControl<string>;
  complementaryInformation: FormControl<string>;
  cgv: FormControl<boolean>;
  customization: FormControl<boolean>;
  birthday: FormControl<string>;
  age: FormControl<number>;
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

const STANDARD_PRICE = 30;
const OPTION_PRICE = 20;
const PREMIUM_PRICE = 90;

@Component({
  selector: 'app-my-dedication',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    BasketSvgComponent,
    DatePickerComponent,
    FormLabelComponent,
    DropdownComponent,
    TextareaComponent,
    EmoLabelComponent,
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

  form: FormGroup<DedicationForm> = this.fb.nonNullable.group({
    type: [null as unknown as DedicationType, Validators.required],
    subType: [null as unknown as DedicationSubType],
    recipient: [DedicationRecipient.relative, Validators.required],
    from: ['', Validators.required],
    to: ['', Validators.required],
    complementaryInformation: [''],
    birthday: [''],
    age: [null as unknown as number],
    cgv: [false, Validators.requiredTrue],
    customization: [false],
  });

  isForRelative: WritableSignal<boolean | undefined> = signal(false);
  isBirthday: WritableSignal<boolean | undefined> = signal(false);

  typeOptions: Signal<LabelValue[]> = signal([
    { value: DedicationType.birthday, emoLabel: 'birthday' },
    { value: DedicationType.bigUp, emoLabel: 'bigUp' },
    { value: DedicationType.valentine, emoLabel: 'valentine' },
    { value: DedicationType.encouragement, emoLabel: 'encouragement' },
    { value: DedicationType.goodNews, emoLabel: 'goodNews' },
    { value: DedicationType.advice, emoLabel: 'advice' },
  ]);
  recipientOptions: Signal<LabelValue<DedicationRecipient>[]> = signal([
    {
      value: DedicationRecipient.me,
      emoLabel: 'forMe',
    },
    {
      value: DedicationRecipient.relative,
      emoLabel: 'forRelative',
    },
  ]);

  price: WritableSignal<number> = signal(STANDARD_PRICE);
  customizationPrice: Signal<number> = signal(OPTION_PRICE);
  subTypeOptions: WritableSignal<LabelValue[]> = signal([]);

  ngOnInit(): void {
    this.document.body.classList.add('bg-smoke');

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
          ? STANDARD_PRICE + OPTION_PRICE
          : STANDARD_PRICE;

        if (!isCustomizationEnabled) {
          this.form.controls.complementaryInformation.reset();
        }

        this.setComplementaryInformationValidators(
          isCustomizationEnabled as boolean
        );
        this.price.set(price);
      });

    valueChangesWithInitial(this.form.controls.type)
      .pipe(
        pairwise(),
        filter((values) => values.includes(DedicationType.birthday)),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe(([, type]) => {
        const isBirthday = type === DedicationType.birthday;
        const birthdayValidators = isBirthday ? [Validators.required] : [];
        const ageValidators = isBirthday
          ? [Validators.required, Validators.min(0), integerValidator]
          : [];

        if (!isBirthday) {
          this.form.controls.birthday.reset();
          this.form.controls.age.reset();
        }

        updateValidators(this.form.controls.birthday, birthdayValidators);
        updateValidators(this.form.controls.age, ageValidators);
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
        this.form.controls.subType.reset();
        updateValidators(this.form.controls.subType, subTypeValidators);

        if (subTypeLabelValues.length) {
          this.price.set(PREMIUM_PRICE);
          this.setComplementaryInformationValidators(true);
        } else {
          this.price.set(STANDARD_PRICE);

          if (this.form.controls.complementaryInformation.value) {
            this.form.controls.customization.setValue(true);
          } else {
            this.setComplementaryInformationValidators(false);
          }
        }
      });
  }

  onSubmit(): void {
    const {
      type,
      recipient,
      from,
      to,
      complementaryInformation,
      birthday,
      age,
      subType,
    } = this.form.value;
    const dedication = {
      id: nanoid(),
      type,
      subType,
      recipient,
      from,
      to,
      complementaryInformation,
      price: this.price(),
      birthday: birthday ? formatDate(birthday, 'YYYY-MM-dd', 'en') : undefined,
      age,
    };
    this.basketService.addDedicationToBasket(dedication as Dedication);

    this.form.reset();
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

const integerValidator: ValidatorFn = (control) => {
  const { value } = control;
  return Number.isInteger(value) ? null : { nonInteger: true };
};
