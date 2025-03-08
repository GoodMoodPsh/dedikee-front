import { CommonModule } from '@angular/common';
import { HttpErrorResponse, HttpStatusCode } from '@angular/common/http';
import {
  ChangeDetectionStrategy,
  Component,
  inject,
  input,
  InputSignal,
  signal,
  WritableSignal,
} from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { ThemeType } from '../../models/theme';
import { NewsletterService } from '../../services/newsletter.service';
import { SubmittableInputComponent } from '../submittable-input/submittable-input.component';
import { ArrowRightSvgComponent } from '../svg/arrow-right-svg.component';

@Component({
  selector: 'app-newsletter-input',
  standalone: true,
  imports: [CommonModule, SubmittableInputComponent, ArrowRightSvgComponent],
  templateUrl: './newsletter-input.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NewsletterInputComponent {
  private readonly toastrService: ToastrService = inject(ToastrService);
  private readonly newsletterService = inject(NewsletterService);

  formControl: FormControl = new FormControl('', [
    Validators.required,
    Validators.email,
  ]);
  backgroundType: InputSignal<ThemeType> = input('dark' as ThemeType);
  isLoading: WritableSignal<boolean> = signal(false);

  async onSubmit(): Promise<void> {
    this.isLoading.set(true);
    try {
      await this.newsletterService.subscribe(this.formControl.value);
      this.formControl.reset();
      this.toastrService.show(
        'Tu receveras bientôt toutes les dernières nouvelles concernant TAYC',
        'MERCI POUR TON INSCRIPTION !'
      );
    } catch (e) {
      let title = 'Impossible de souscrire à la newsletter';
      let message = 'Une erreur est survenue !';

      if (e instanceof HttpErrorResponse) {
        title = 'Désolé, vous ne pouvez pas souscrire à la newsletter';

        if (e.status === HttpStatusCode.Conflict) {
          message = 'Vous avez déjà souscrit !';
        } else if (e.status === HttpStatusCode.BadRequest) {
          message = 'Veuillez entrer une adresse mail valide !';
        }
      }

      this.toastrService.error(message, title);
    } finally {
      this.isLoading.set(false);
    }
  }
}
