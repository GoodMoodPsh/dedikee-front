import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { environment } from '../../../environments/environment';
import { toast } from 'ngx-sonner';

@Component({
  selector: 'app-login',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginComponent {
  readonly bgUrl = '/images/jpg/background.png';
  readonly leftCardUrl = '/images/jpg/leftimage.png';

  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  showPassword = false;

  readonly loading = signal(false);
  readonly errorMessage = signal<string | null>(null);

  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  isValid = computed(() => this.form.valid);

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  async onLogin() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      toast.warning('Veuillez remplir correctement le formulaire.');
      return;
    }

    this.loading.set(true);
    this.errorMessage.set(null);

    const email = this.form.value.email ?? '';
    const password = this.form.value.password ?? '';

    try {
      const res = await this.authService.login({ email, password });
      console.log('LOGIN RESPONSE', res);

      if (!res?.user?.id) {
  toast.error('Réponse de connexion invalide.');
  return;
}

const fullUser = await this.authService.getUserById(res.user.id);
console.log('FULL USER FROM DB', fullUser);

localStorage.setItem('auth_user', JSON.stringify(fullUser));
localStorage.setItem('userId', fullUser.id);
localStorage.setItem('email', fullUser.email ?? '');

toast.success('Connexion réussie 🎉');

await this.router.navigate(['/profil']);
    } catch (e: any) {
      console.error('LOGIN ERROR', e);

      const msg = e?.message ?? 'UNKNOWN_ERROR';

      if (msg === 'INVALID_CREDENTIALS') {
        toast.error('Email ou mot de passe incorrect.');
      } else if (msg === 'PASSWORD_LOGIN_NOT_AVAILABLE_USE_SOCIAL') {
        toast.info('Utilise Google ou Facebook pour te connecter.');
      } else {
        toast.error('Une erreur est survenue.');
      }
    } finally {
      this.loading.set(false);
    }
  }

  goToForgotPassword() {
    toast.info('Redirection vers récupération de mot de passe...');
    this.router.navigateByUrl('/forget');
  }

  onSocial(provider: 'google' | 'facebook' | 'apple') {
  this.errorMessage.set(null);

  console.log('API URL', environment.apiUrl);
  if (provider === 'apple') {
    toast.warning("La connexion Apple n'est pas encore disponible.");
    return;
  }

  const baseUrl = environment.apiUrl.replace(/\/$/, '');
  const redirect = `${window.location.origin}/auth/callback`;
  console.log('BASE URL', baseUrl);

  const url =
    `${baseUrl}/auth/oauth/${provider}/start` +
    `?redirect=${encodeURIComponent(redirect)}`;

  toast.loading(`Redirection vers ${provider}...`);
  window.location.href = url;
}
}