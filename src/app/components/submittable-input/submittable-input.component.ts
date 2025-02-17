import { CommonModule } from '@angular/common';
import {
  AfterContentInit,
  ChangeDetectionStrategy,
  Component,
  ContentChild,
  effect,
  ElementRef,
  input,
  InputSignal,
  output,
  OutputEmitterRef,
  signal,
  WritableSignal,
} from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { ThemeType } from '../../models/theme';

@Component({
  selector: 'app-submittable-input',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './submittable-input.component.html',
  styleUrl: './submittable-input.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SubmittableInputComponent implements AfterContentInit {
  @ContentChild('button') projectedButton?: ElementRef<HTMLButtonElement>;

  formControl: InputSignal<FormControl> = input(
    new FormControl('', [Validators.required])
  );
  placeholder: InputSignal<string> = input('');
  backgroundType: InputSignal<ThemeType> = input('dark' as ThemeType);
  isLoading: InputSignal<boolean> = input(false);
  isFocused: WritableSignal<boolean> = signal(false);
  hasContentButton: WritableSignal<boolean> = signal(false);

  constructor() {
    effect(() => {
      const isLoading = this.isLoading();

      if (isLoading) {
        this.formControl().disable();
      } else {
        this.formControl().enable();
      }
    });
  }

  submit: OutputEmitterRef<void> = output();

  onSubmit(event: SubmitEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.submit.emit();
  }

  toggleFocus(): void {
    this.isFocused.set(!this.isFocused());
  }

  ngAfterContentInit(): void {
    this.hasContentButton.set(!!this.projectedButton);
  }
}
