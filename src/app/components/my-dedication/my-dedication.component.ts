import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  inject,
  OnInit,
  signal,
  Signal,
} from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { map, startWith } from 'rxjs';
import { DedicationRecipient, DedicationType } from '../../models/dedication';
import { LabelValue } from '../../models/label-value';
import { BasketSvgComponent } from '../svg/basket-svg.component';

interface DedicationForm {
  type: FormControl<DedicationType | null>;
  recipient: FormControl<DedicationRecipient | null>;
  from: FormControl<string | null>;
  to: FormControl<string | null>;
  message: FormControl<string | null>;
  complementaryInformation: FormControl<string | null>;
  cgv: FormControl<boolean | null>;
}

@Component({
  selector: 'app-my-dedication',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, BasketSvgComponent],
  templateUrl: './my-dedication.component.html',
  styleUrl: './my-dedication.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MyDedicationComponent implements OnInit {
  private fb: FormBuilder = inject(FormBuilder);
  private destroyRef = inject(DestroyRef);

  form: FormGroup<DedicationForm> = this.fb.group({
    type: [DedicationType.birthday, Validators.required],
    recipient: [DedicationRecipient.relative, Validators.required],
    from: ['', Validators.required],
    to: ['', Validators.required],
    message: ['', Validators.required],
    complementaryInformation: [''],
    cgv: [false, Validators.requiredTrue],
  });

  isForRelative: Signal<boolean | undefined> = toSignal(
    this.form.controls.recipient.valueChanges.pipe(
      startWith(this.form.controls.recipient.value),
      map((recipient) => recipient === DedicationRecipient.relative)
    )
  );

  typeOptions: Signal<LabelValue[]> = signal([
    { label: '🥳 Souhaiter un anniversaire', value: DedicationType.birthday },
  ]);
  recipientOptions: Signal<LabelValue<DedicationRecipient>[]> = signal([
    {
      value: DedicationRecipient.me,
      label: 'Pour moi',
      labelEmoji: '😎',
    },
    {
      value: DedicationRecipient.relative,
      label: 'Pour un proche',
      labelEmoji: '🩷',
    },
  ]);

  ngOnInit(): void {
    this.form.controls.recipient.valueChanges
      .pipe(
        startWith(this.form.controls.recipient.value),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe((recipient) => {
        const fromValidators =
          recipient === DedicationRecipient.relative
            ? [Validators.required]
            : [];
        this.form.controls.from.setValidators(fromValidators);
        this.form.controls.from.updateValueAndValidity();
      });
  }

  onSubmit(): void {
    console.log('// TODO: add to basket', this.form.value);
  }
}
