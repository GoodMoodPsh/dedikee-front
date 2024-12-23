import {
  ChangeDetectionStrategy,
  Component,
  input,
  InputSignal,
  signal,
  Signal,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, Validators } from '@angular/forms';
import { ThemeType } from '../../models/theme';
import { SubmittableInputComponent } from '../submittable-input/submittable-input.component';
import { ArrowRightSvgComponent } from '../svg/arrow-right-svg.component';

@Component({
  selector: 'app-newsletter-input',
  standalone: true,
  imports: [CommonModule, SubmittableInputComponent, ArrowRightSvgComponent],
  templateUrl: './newsletter-input.component.html',
  styleUrls: ['./newsletter-input.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NewsletterInputComponent {
  formControl: Signal<FormControl> = signal(
    new FormControl('', [Validators.required, Validators.email]),
  );
  arrowSubmit: InputSignal<boolean> = input(false);
  backgroundType: InputSignal<ThemeType> = input('dark' as ThemeType);

  onSubmit(): void {
    // TODO: register for newsletter
    console.log('// TODO: Register', this.formControl().value);
  }
}
