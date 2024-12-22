import {
  ChangeDetectionStrategy,
  Component,
  signal,
  Signal,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, Validators } from '@angular/forms';
import { SubmittableInputComponent } from '../submittable-input/submittable-input.component';

@Component({
  selector: 'app-newsletter-input',
  standalone: true,
  imports: [CommonModule, SubmittableInputComponent],
  templateUrl: './newsletter-input.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NewsletterInputComponent {
  formControl: Signal<FormControl> = signal(
    new FormControl('', [Validators.required, Validators.email]),
  );

  onSubmit(): void {
    // TODO: register for newsletter
    console.log('// TODO: Register', this.formControl().value);
  }
}
