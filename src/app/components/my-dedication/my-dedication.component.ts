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
import { NgOptionComponent, NgSelectComponent } from '@ng-select/ng-select';
import { nanoid } from 'nanoid';
import { ToastrService } from 'ngx-toastr';
import {
  updateValidators,
  valueChangesWithInitial,
} from '../../functions/form';
import {
  Dedication,
  DedicationRecipient,
  DedicationType,
} from '../../models/dedication';
import { LabelValue } from '../../models/label-value';
import { BasketService } from '../../services/basket.service';
import { DatePickerComponent } from '../date-picker/date-picker.component';
import { EmoLabelComponent } from '../emo-label/emo-label.component';
import { FormLabelComponent } from '../form-label/form-label.component';
import { BasketSvgComponent } from '../svg/basket-svg.component';

interface DedicationForm {
  type: FormControl<DedicationType>;
  recipient: FormControl<DedicationRecipient>;
  from: FormControl<string>;
  to: FormControl<string>;
  complementaryInformation: FormControl<string>;
  cgv: FormControl<boolean>;
  customization: FormControl<boolean>;
  birthday: FormControl<string>;
  age: FormControl<number>;
}

@Component({
  selector: 'app-my-dedication',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    BasketSvgComponent,
    NgSelectComponent,
    NgOptionComponent,
    EmoLabelComponent,
    DatePickerComponent,
    FormLabelComponent,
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
    {
      value: DedicationType.encouragement,
      emoLabel: 'encouragement',
      disabled: true,
    },
    { value: DedicationType.goodNews, emoLabel: 'goodNews', disabled: true },
    { value: DedicationType.advice, emoLabel: 'advice', disabled: true },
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

  price: WritableSignal<number> = signal(16);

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
        const price = isCustomizationEnabled ? 26 : 16;
        const complementaryInformationValidators = isCustomizationEnabled
          ? [Validators.required, Validators.maxLength(150)]
          : [];

        if (!isCustomizationEnabled) {
          this.form.controls.complementaryInformation.reset();
        }

        updateValidators(
          this.form.controls.complementaryInformation,
          complementaryInformationValidators
        );
        this.price.set(price);
      });

    valueChangesWithInitial(this.form.controls.type)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((type) => {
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
    } = this.form.value;
    const dedication = {
      id: nanoid(),
      dedicationType: type,
      dedicationRecipient: recipient,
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
}

const integerValidator: ValidatorFn = (control) => {
  const { value } = control;
  return Number.isInteger(value) ? null : { nonInteger: true };
};
