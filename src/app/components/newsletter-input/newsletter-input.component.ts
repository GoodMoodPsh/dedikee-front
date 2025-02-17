import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  inject,
  input,
  InputSignal,
  signal,
  Signal,
  WritableSignal,
} from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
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
  private readonly toastrService: ToastrService = inject(ToastrService);

  formControl: Signal<FormControl> = signal(
    new FormControl('', [Validators.required, Validators.email])
  );
  arrowSubmit: InputSignal<boolean> = input(false);
  backgroundType: InputSignal<ThemeType> = input('dark' as ThemeType);
  isLoading: WritableSignal<boolean> = signal(false);

  async onSubmit(): Promise<void> {
    this.isLoading.set(true);
    try {
      // TODO: register for newsletter
      await new Promise((resolve) => {
        setTimeout(() => {
          console.log('// TODO: Register', this.formControl().value);
          resolve(true);
        }, 2000);
      });
      this.formControl().reset();
      this.toastrService.show(
        'Tu receveras bientôt toutes les dernières nouvelles concernant TAYC',
        'MERCI POUR TON INSCRIPTION !'
      );
    } catch {
      this.toastrService.error(
        'Vous avez déjà souscrit',
        'Désolé, vous ne pouvez pas souscrire à la newsletter'
      );
    } finally {
      this.isLoading.set(false);
    }
  }
}
