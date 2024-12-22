import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  input,
  InputSignal,
  output,
  OutputEmitterRef,
  signal,
  WritableSignal,
} from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-submittable-input',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './submittable-input.component.html',
  styleUrl: './submittable-input.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SubmittableInputComponent {
  formControl: InputSignal<FormControl> = input(
    new FormControl('', [Validators.required]),
  );
  placeholder: InputSignal<string> = input('');
  isFocused: WritableSignal<boolean> = signal(false);

  submit: OutputEmitterRef<void> = output();

  onSubmit(event: SubmitEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.submit.emit();
  }

  toggleFocus(): void {
    this.isFocused.set(!this.isFocused());
  }
}
