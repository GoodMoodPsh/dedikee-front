import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { toast } from 'ngx-sonner';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-forget-passwoerd',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './forget-passwoerd.component.html',
  styleUrl: './forget-passwoerd.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ForgetPasswoerdComponent {  
  readonly bgUrl = '/images/jpg/background.png';

  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
    private toastrService = inject(ToastrService);


  readonly loading = signal(false);

  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
  });

  isValid = computed(() => this.form.valid);

  async onContinue() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      toast.warning('Veuillez saisir un email valide.');
      return;
    }

    const email = this.form.value.email ?? '';

    this.loading.set(true);
    try {
      await this.authService.forgotPassword({ email });

      // ✅ message générique (anti-enumeration)
//       toast.success(
//   "DEMANDE BIEN ENREGISTRÉE.",
//   {
//     description:
//       "Vous recevrez un e-mail d’ici peu. Vérifiez vos courriers indésirables si vous ne le voyez pas.",
//   }
// );

this.toastrService.success(
        'DEMANDE BIEN ENREGISTRÉE!',
        'Vous recevrez un e-mail d’ici peu. Vérifiez vos courriers indésirables si vous ne le voyez pas.'
      );

      // option UX : désactiver le form ou rediriger
       await this.router.navigateByUrl('/login');
    } catch {
      toast.error("Une erreur est survenue. Réessaie plus tard.");
      this.toastrService.error(
        '',
        'Une erreur est survenue. Réessaie plus tard.'
      );
    } finally {
      this.loading.set(false);
    }
  }

  goBack() {
    this.router.navigateByUrl('/login');
  }
}
