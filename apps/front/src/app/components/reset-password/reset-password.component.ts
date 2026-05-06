import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ToastrService } from 'ngx-toastr';


@Component({
  selector: 'app-reset-password',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './reset-password.component.html',
  styleUrl: './reset-password.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ResetPasswordComponent { 





 readonly bgUrl = '/images/jpg/background.jpg';
 private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
    private toastrService = inject(ToastrService);
  

  readonly loading = signal(false);
  readonly errorMessage = signal<string | null>(null);

  readonly token = this.route.snapshot.queryParamMap.get('token');

  showPassword = false;

  form = this.fb.group(
    {
      newPassword: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required]],
    },
    { validators: this.passwordMatchValidator }
  );

  private passwordMatchValidator(group: any) {
    const pass = group.get('newPassword')?.value;
    const confirm = group.get('confirmPassword')?.value;

    return pass === confirm ? null : { passwordMismatch: true };
  }

  async onSubmit() {
    
    if (this.form.invalid || !this.token) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading.set(true);
    this.errorMessage.set(null);

    try {
      await this.authService.resetPassword({
        token: this.token,
        newPassword: this.form.value.newPassword!,
      });

      this.toastrService.success(
        '',
        'Mot de passe modifié avec succès!'
      );
      //alert('Mot de passe modifié avec succès ✅');

      await this.router.navigateByUrl('/login');
    } catch (e: unknown) {
  const error = e as {
    message?: string;
  };

  const msg = error.message ?? 'UNKNOWN_ERROR';

  this.errorMessage.set(
    msg === 'TOKEN_INVALID_OR_EXPIRED'
      ? 'Le lien est invalide ou expiré.'
      : 'Erreur lors de la réinitialisation.'
  );
} finally {
      this.loading.set(false);
    }
  }
}