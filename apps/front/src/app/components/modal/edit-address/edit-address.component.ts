import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
  computed,
  inject,
  signal,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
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
  selector: 'app-edit-address',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './edit-address.component.html',
  styleUrl: './edit-address.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EditAddressComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);

  @Input({ required: true }) user!: ProfileUser;
  @Output() close = new EventEmitter<void>();
  @Output() saved = new EventEmitter<any>();

  readonly loading = signal(false);

  form = this.fb.group({
    line1: [''],
    postalCity: [''],
    country: [''],
  });

  readonly isValid = computed(() => this.form.valid);

  ngOnInit(): void {
    this.form.patchValue({
      line1: this.user?.billingAddress?.line1 ?? '',
      postalCity: this.user?.billingAddress?.postalCity ?? '',
      country: this.user?.billingAddress?.country ?? '',
    });
  }

  onClose(): void {
    this.close.emit();
  }

  async confirm(): Promise<void> {
    const value = this.form.getRawValue();

    const payload = {
      address: {
        line1: value.line1 ?? '',
        postalCity: value.postalCity ?? '',
        country: value.country ?? '',
      },
    };

    this.loading.set(true);

    try {
      const updatedUser = await this.authService.updateProfile(this.user.id, payload);
      console.log('UPDATED ADDRESS RESPONSE', updatedUser);
      toast.success('Adresse de facturation mise à jour avec succès.');
      this.saved.emit(updatedUser);
    } catch (e) {
      console.error('UPDATE ADDRESS ERROR', e);
      toast.error("Une erreur est survenue lors de la mise à jour.");
    } finally {
      this.loading.set(false);
    }
  }
}