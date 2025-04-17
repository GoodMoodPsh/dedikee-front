import { CommonModule } from '@angular/common';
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
import { OrderService } from '../../services/order.service';
import { FormLabelComponent } from '../form-label/form-label.component';

interface InformationForm {
  email: FormControl<string | null>;
  sameEmailAddress: FormControl<boolean | null>;
  recipientEmail: FormControl<string | null>;
  firstName: FormControl<string | null>;
  lastName: FormControl<string | null>;
  company: FormControl<string | null>;
  address: FormControl<string | null>;
  complementaryAddress: FormControl<string | null>;
  zipCode: FormControl<string | null>;
  city: FormControl<string | null>;
  country: FormControl<string | null>;
  phoneNumber: FormControl<string | null>;
  subscribeToMail: FormControl<boolean | null>;
  subscribeToSms: FormControl<boolean | null>;
}

@Component({
  selector: 'app-tunnel-information',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormLabelComponent, RouterLink],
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
    company: [''],
    address: ['', [Validators.required]],
    complementaryAddress: [''],
    zipCode: ['', [Validators.required]],
    city: ['', [Validators.required]],
    country: ['', [Validators.required]],
    phoneNumber: [''],
    subscribeToMail: [false],
    subscribeToSms: [false],
  });

  ngOnInit(): void {
    this.form.controls.sameEmailAddress.valueChanges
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
        this.form.patchValue({ recipientEmail: email });
      });
  }

  async onSubmit(): Promise<void> {
    await this.orderService.createOrder();
    console.log(this.form.getRawValue());
    this.router.navigate(['/ma-commande', 'paiement']);
  }
}
