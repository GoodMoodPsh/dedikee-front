import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { toast } from 'ngx-sonner';

@Component({
  selector: 'app-auth-callback',
  standalone: true,
  imports: [CommonModule],
  template: `
    <p>Connexion en cours...</p>
    <p *ngIf="error() as err" style="color: red;">{{ err }}</p>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AuthCallbackComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly authService = inject(AuthService);

  readonly error = signal<string | null>(null);

  async ngOnInit() {
    const qp = this.route.snapshot.queryParamMap;

    const provider = qp.get('provider');
    const userId = qp.get('userId');
    const email = qp.get('email');

    const error = qp.get('error') ?? qp.get('message');

    if (error) {
      this.error.set('Connexion OAuth échouée.');
      await this.router.navigateByUrl('/login', { replaceUrl: true });
      return;
    }

    if (!userId || !email) {
      this.error.set('Paramètres OAuth manquants. Merci de réessayer.');
      await this.router.navigateByUrl('/login', { replaceUrl: true });
      return;
    }

    localStorage.setItem('userId', userId);
    localStorage.setItem('email', email);
    if (provider) {
      localStorage.setItem('provider', provider);
    }

    try {
      const fullUser = await this.authService.getUserById(userId);
      localStorage.setItem('auth_user', JSON.stringify(fullUser));
    } catch (e) {
      console.error('GET USER AFTER OAUTH ERROR', e);

      const fallbackUser = {
        id: userId,
        email,
        provider: provider ?? '',
      };

      localStorage.setItem('auth_user', JSON.stringify(fallbackUser));
    }

    toast.success('Connexion réussie 🎉');
    await this.router.navigateByUrl('/profil', { replaceUrl: true });
  }
}