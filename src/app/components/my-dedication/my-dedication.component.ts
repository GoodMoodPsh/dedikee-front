import { CommonModule, DOCUMENT } from '@angular/common';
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
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Router } from '@angular/router';
import { NgOptionComponent, NgSelectComponent } from '@ng-select/ng-select';
import { nanoid } from 'nanoid';
import { ToastrService } from 'ngx-toastr';
import { map, startWith } from 'rxjs';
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
import { EmoLabelComponent } from '../emo-label/emo-label.component';
import { BasketSvgComponent } from '../svg/basket-svg.component';

interface DedicationForm {
  type: FormControl<DedicationType | null>;
  recipient: FormControl<DedicationRecipient | null>;
  from: FormControl<string | null>;
  to: FormControl<string | null>;
  complementaryInformation: FormControl<string | null>;
  cgv: FormControl<boolean | null>;
  customization: FormControl<boolean | null>;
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

  form: FormGroup<DedicationForm> = this.fb.group({
    type: [null as unknown as DedicationType, Validators.required],
    recipient: [null as unknown as DedicationRecipient, Validators.required],
    from: ['', Validators.required],
    to: ['', Validators.required],
    complementaryInformation: [''],
    cgv: [false, Validators.requiredTrue],
    customization: [false],
  });

  isForRelative: Signal<boolean | undefined> = toSignal(
    this.form.controls.recipient.valueChanges.pipe(
      startWith(this.form.controls.recipient.value),
      map((recipient) => recipient === DedicationRecipient.relative)
    )
  );

  typeOptions: Signal<LabelValue[]> = signal([
    { value: DedicationType.birthday, emoLabel: 'birthday', disabled: true },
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
          this.form.controls.from.setValue(null);
        }

        updateValidators(this.form.controls.from, fromValidators);
      });

    valueChangesWithInitial(this.form.controls.customization)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((isCustomizationEnabled) => {
        const price = isCustomizationEnabled ? 26 : 16;
        const complementaryInformationValidators = isCustomizationEnabled
          ? [Validators.required, Validators.maxLength(150)]
          : [];

        if (!isCustomizationEnabled) {
          this.form.controls.complementaryInformation.setValue(null);
        }

        updateValidators(
          this.form.controls.complementaryInformation,
          complementaryInformationValidators
        );
        this.price.set(price);
      });
  }

  onSubmit(): void {
    const { type, recipient, from, to, complementaryInformation } =
      this.form.value;
    const dedication = {
      id: nanoid(),
      dedicationType: type,
      dedicationRecipient: recipient,
      from,
      to,
      complementaryInformation,
      price: this.price(),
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
