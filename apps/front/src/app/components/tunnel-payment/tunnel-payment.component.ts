import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  inject,
  input,
  InputSignal,
  OnInit,
  signal,
  WritableSignal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import {
  Stripe,
  StripeElements,
  StripePaymentElement,
  StripePaymentElementChangeEvent,
} from '@stripe/stripe-js';
import { ToastrService } from 'ngx-toastr';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import { debounceTime, distinctUntilChanged, fromEvent, map } from 'rxjs';
import {
  STRIPE_APPEARANCE,
  STRIPE_FONTS,
  STRIPE_PAYMENT_ELEMENT_OPTIONS,
} from '../../constants/stripe';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tunnel-payment',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './tunnel-payment.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TunnelPaymentComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  private readonly toastrService = inject(ToastrService);
  private readonly ngxUiLoaderService = inject(NgxUiLoaderService);

  stripe: InputSignal<Stripe> = input.required();
  stripeClientSecret: InputSignal<string> = input.required();

  isPaymentFormComplete: WritableSignal<boolean> = signal(false);

  private elements!: StripeElements;
  private paymentElement!: StripePaymentElement;

  async ngOnInit(): Promise<void> {
    this.initializeStripeForm();
  }

  private initializeStripeForm() {
    this.ngxUiLoaderService.start();
    this.elements = this.stripe().elements({
      appearance: STRIPE_APPEARANCE,
      fonts: STRIPE_FONTS,
      clientSecret: this.stripeClientSecret(),
    });

    this.paymentElement = this.elements.create(
      'payment',
      STRIPE_PAYMENT_ELEMENT_OPTIONS
    );

    this.paymentElement.mount('#payment-element');

    fromEvent(this.paymentElement, 'ready')
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => {
        this.ngxUiLoaderService.stop();
      });

    fromEvent(this.paymentElement, 'change')
      .pipe(
        debounceTime(300),
        map((e) => (e as StripePaymentElementChangeEvent).complete),
        distinctUntilChanged(),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe((isComplete) => {
        this.isPaymentFormComplete.set(isComplete);
      });
  }

  async onSubmit(event: SubmitEvent): Promise<void> {
    event.preventDefault();
    this.ngxUiLoaderService.start();

    const { error } = await this.stripe().confirmPayment({
      elements: this.elements,
      confirmParams: {
        // TODO: get and set receipt from order information
        receipt_email: '',
        return_url: `${window.location.origin}/ma-commande/confirmation`,
      },
    });

    if (error) {
      this.ngxUiLoaderService.stop();
      this.toastrService.error(error.message);
      console.log(error);
    }
  }
}
