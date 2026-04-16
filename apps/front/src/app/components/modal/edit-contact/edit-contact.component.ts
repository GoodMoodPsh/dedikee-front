import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output,
  computed,
  inject,
  signal,
  OnInit,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { toast } from 'ngx-sonner';
import { AuthService } from '../../../services/auth.service';

export type PreferenceType = 'none' | 'email' | 'sms' | 'both';

export interface BillingAddress {
  line1: string;
  postalCity: string;
  country: string;
}

export interface ProfileUser {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  billingAddress: BillingAddress;
  preference: PreferenceType;
}

@Component({
  selector: 'app-edit-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './edit-contact.component.html',
  styleUrl: './edit-contact.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EditContactComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);

  @Input({ required: true }) user!: ProfileUser;
  @Output() close = new EventEmitter<void>();
  @Output() saved = new EventEmitter<any>();

  readonly loading = signal(false);

  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    firstName: ['', [Validators.required]],
    lastName: ['', [Validators.required]],
    phone: [''],
  });

  readonly isValid = computed(() => this.form.valid);

  ngOnInit(): void {
    const names = (this.user?.fullName ?? '').trim().split(' ');
    const firstName = names[0] ?? '';
    const lastName = names.slice(1).join(' ') ?? '';

    this.form.patchValue({
      email: this.user?.email ?? '',
      firstName,
      lastName,
      phone: this.user?.phone ?? '',
    });
  }

  onClose(): void {
    this.close.emit();
  }

  async confirm(): Promise<void> {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      toast.warning('Veuillez remplir correctement le formulaire.');
      return;
    }

    const value = this.form.getRawValue();

    const payload = {
      email: value.email ?? '',
      firstName: value.firstName ?? '',
      lastName: value.lastName ?? '',
      phone: value.phone ?? '',
    };

    this.loading.set(true);

    try {
    const updatedUser = await this.authService.updateProfile(this.user.id, payload);
    console.log('UPDATED USER RESPONSE', updatedUser);
    toast.success('Coordonnées mises à jour avec succès.');
    this.saved.emit(updatedUser); 
   } catch (e) {
      console.error('UPDATE PROFILE ERROR', e);
      toast.error("Une erreur est survenue lors de la mise à jour.");
    } finally {
      this.loading.set(false);
    }
  }
}