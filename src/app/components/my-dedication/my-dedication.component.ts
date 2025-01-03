import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  inject,
  signal,
  Signal,
} from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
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
export class MyDedicationComponent {
  private fb: FormBuilder = inject(FormBuilder);

  form: FormGroup<DedicationForm> = this.fb.group({
    type: [DedicationType.birthday, Validators.required],
    recipient: [DedicationRecipient.acquaintance, Validators.required],
    from: ['', Validators.email],
    to: ['', [Validators.required, Validators.email]],
    message: ['', Validators.required],
    complementaryInformation: [''],
    cgv: [false, Validators.requiredTrue],
  });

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
      value: DedicationRecipient.acquaintance,
      label: 'Pour une connaissance',
      labelEmoji: '🩷',
    },
  ]);

  onSubmit(): void {
    console.log('// TODO: add to basket', this.form.value);
  }
}
