import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  inject,
  OnInit,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { filter } from 'rxjs';
import { valueChangesWithInitial } from '../../functions/form';
import { BillingInformation } from '../../models/api';
import { OrderService } from '../../services/order.service';
import { FormLabelComponent } from '../form-label/form-label.component';
import { MessageCardComponent } from "../message-card/message-card.component";

interface InformationForm {
  email: FormControl<string | null>;
  sameEmailAddress: FormControl<boolean | null>;
  recipientEmail: FormControl<string | null>;
  firstName: FormControl<string | null>;
  lastName: FormControl<string | null>;
  companyName: FormControl<string | null>;
  addressLine1: FormControl<string | null>;
  addressLine2: FormControl<string | null>;
  postalCode: FormControl<string | null>;
  city: FormControl<string | null>;
  countryCode: FormControl<string | null>;
  phoneNumber: FormControl<string | null>;
  subscribeToNewsletter: FormControl<boolean | null>;
  subscribeToSms: FormControl<boolean | null>;
}

@Component({
  selector: 'app-tunnel-information',
  standalone: true,
  imports: [ReactiveFormsModule, FormLabelComponent, RouterLink, MessageCardComponent],
  templateUrl: './tunnel-information.component.html',
  styleUrl: './tunnel-information.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TunnelInformationComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly destroyRef = inject(DestroyRef);
  private readonly router = inject(Router);
  private readonly orderService = inject(OrderService);

  form: FormGroup<InformationForm> = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    sameEmailAddress: [false],
    recipientEmail: ['', [Validators.required, Validators.email]],
    firstName: ['', [Validators.required]],
    lastName: ['', [Validators.required]],
    companyName: [''],
    addressLine1: ['', [Validators.required]],
    addressLine2: [''],
    postalCode: ['', [Validators.required]],
    city: ['', [Validators.required]],
    countryCode: ['', [Validators.required]],
    phoneNumber: [''],
    subscribeToNewsletter: [false],
    subscribeToSms: [false],
  });

  ngOnInit(): void {
    this.prefillFromConnectedUser();
    this.prefillFromSavedBillingInformation();
    this.setupSameEmailAddressSync();
  }

  private getConnectedUser(): any | null {
    try {
      const rawUser = localStorage.getItem('auth_user');
      return rawUser ? JSON.parse(rawUser) : null;
    } catch (error) {
      console.error('Impossible de lire auth_user depuis le localStorage', error);
      return null;
    }
  }

private prefillFromConnectedUser(): void {
  const connectedUser = this.getConnectedUser();

  if (!connectedUser) {
    return;
  }

  const profile = connectedUser.profile;
  const address = profile?.address;

  this.form.patchValue({
    email: connectedUser.email ?? '',
    sameEmailAddress: true,
    recipientEmail: connectedUser.email ?? '',

    firstName: profile?.firstName ?? '',
    lastName: profile?.lastName ?? '',
    companyName: '',

    addressLine1: address?.line1 ?? '',
    addressLine2: '',
    postalCode: this.extractPostalCode(address?.postalCity) ?? '',
    city: this.extractCity(address?.postalCity) ?? '',
    countryCode: address?.country ?? '',
    phoneNumber: profile?.phone ?? '',

    subscribeToNewsletter:
      profile?.preference === 'email' || profile?.preference === 'both',
    subscribeToSms:
      profile?.preference === 'sms' || profile?.preference === 'both',
  });
}

private extractPostalCode(postalCity: string | null | undefined): string {
  if (!postalCity) {
    return '';
  }

  const match = postalCity.match(/^(\d{4,6})\s+(.*)$/);
  return match ? match[1] : '';
}

private extractCity(postalCity: string | null | undefined): string {
  if (!postalCity) {
    return '';
  }

  const match = postalCity.match(/^(\d{4,6})\s+(.*)$/);
  return match ? match[2] : postalCity;
}

  private prefillFromSavedBillingInformation(): void {
    const currentBillingInformation = this.orderService.billingInformation;

    if (!currentBillingInformation) {
      return;
    }

    this.form.patchValue({
      ...currentBillingInformation,
      sameEmailAddress:
        currentBillingInformation.email ===
        currentBillingInformation.recipientEmail,
    });
  }

  private setupSameEmailAddressSync(): void {
    valueChangesWithInitial(this.form.controls.sameEmailAddress)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((sameEmailAddress) => {
        if (sameEmailAddress) {
          this.form.patchValue({
            recipientEmail: this.form.controls.email.value,
          });
          this.form.controls.recipientEmail.disable();
        } else {
          this.form.controls.recipientEmail.enable();
        }
      });

    this.form.controls.email.valueChanges
      .pipe(
        filter(() => !!this.form.controls.sameEmailAddress.value),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe((email) => {
        this.form.patchValue({
          recipientEmail: email,
        });
      });
  }

  async onSubmit(): Promise<void> {
    const { sameEmailAddress, ...createBillingInformationPayload } =
      this.form.getRawValue();

    const shouldSaveBillingInformation =
      !this.orderService.billingInformation ||
      Object.entries(createBillingInformationPayload).some(
        ([key, value]) =>
          value !==
          this.orderService.billingInformation?.[
            key as keyof BillingInformation
          ]
      );

    if (shouldSaveBillingInformation) {
      await this.orderService.saveBillingInformation({
        id: this.orderService.billingInformation?.id as string,
        ...createBillingInformationPayload,
      } as BillingInformation);
    }

    await this.router.navigate(['/ma-commande', 'paiement']);
  }
}