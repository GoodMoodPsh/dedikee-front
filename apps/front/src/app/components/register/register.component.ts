import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { environment } from '../../../environments/environment';
import { ToastrService } from 'ngx-toastr';




@Component({
  selector: 'app-register',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RegisterComponent {
  readonly bgUrl = '/images/jpg/background.png';
  readonly leftCardUrl = '/images/jpg/leftimage.png';

  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private toastrService = inject(ToastrService);
  

  // ✅ mot de passe par défaut (min 8)
  private readonly DEFAULT_PASSWORD = 'password123';

  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
  });

  isValid = computed(() => this.form.valid);

  private generateDefaultPassword(): string {
  return crypto.randomUUID().replace(/-/g, '') + 'A1';
}
async onContinue() {
    // if (this.form.invalid) {
    //   this.form.markAllAsTouched();
    //   toast.warning('Veuillez saisir un email valide.');
    //   return;
    // }

    const email = this.form.value.email ?? '';

    try {
      // 1. Création du compte
      const res = await this.authService.register({
        email,
        password: this.generateDefaultPassword(),
      });

      console.log('Compte créé :', res);

      // 2. Envoi automatique du mail de reset
      await this.authService.forgotPassword({ email });

      this.toastrService.success(
        'COMPTE CRÉÉ AVEC SUCCÈS!',
        'Un email de réinitialisation du mot de passe a été envoyé.'
      );

      // option : redirection
      await this.router.navigateByUrl('/login');

    }catch (e: unknown) {
  console.error('Erreur création compte :', e);

  const error = e as {
    status?: number;
    error?: {
      message?: string;
    };
  };

  const status = error.status;
  const message = error.error?.message;

  if (status === 409 || message === 'EMAIL_ALREADY_USED') {
    this.toastrService.error('', 'Cet email est déjà utilisé.');
    return;
  }

  if (status === 400) {
    this.toastrService.error('', 'Email invalide.');
    return;
  }

  this.toastrService.error('', 'Erreur serveur. Réessaie plus tard.');
}
  }

  onCreateAccount() {
    return this.onContinue();
  }

  onSocial(provider: 'facebook' | 'google' | 'apple') {
  const redirect = encodeURIComponent(window.location.origin + '/auth/callback');
  window.location.href = `${environment.apiUrl}/auth/oauth/${provider}/start?redirect=${redirect}`;
}
goToLogin() {
  this.router.navigate(['/login']);
}
}