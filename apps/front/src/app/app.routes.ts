import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, Route, Router } from '@angular/router';
import { loadStripe } from '@stripe/stripe-js/pure/index';
import { environment } from '../environments/environment';
import { paymentGuard } from './guards/payment.guard';
import { DedicationService } from './services/dedication.service';
import { OrderService } from './services/order.service';

export const appRoutes: Route[] = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () =>
      import('./components/home/home.component').then((m) => m.HomeComponent),
  },
  {
    path: 'ma-dedikee',
    children: [
      {
        path: '',
        pathMatch: 'full',
        loadComponent: () =>
          import('./components/my-dedication/my-dedication.component').then(
            (m) => m.MyDedicationComponent
          ),
      },
      {
        path: ':id',
        resolve: {
          dedication: (route: ActivatedRouteSnapshot) => {
            const dedicationService = inject(DedicationService);
            const router = inject(Router);

            try {
              return dedicationService.get(route.params['id']);
            } catch {
              router.navigate(['/ma-dedikee']);
              return null;
            }
          },
        },
        loadComponent: () =>
          import('./components/my-dedication/my-dedication.component').then(
            (m) => m.MyDedicationComponent
          ),
      },
    ],
  },
  {
    path: 'mon-panier',
    loadComponent: () =>
      import('./components/basket/basket.component').then(
        (m) => m.BasketComponent
      ),
  },
  {
    path: 'ma-commande',
    loadComponent: () =>
      import('./components/tunnel/tunnel.component').then(
        (m) => m.TunnelComponent
      ),
    children: [
      {
        path: 'mes-informations',
        loadComponent: () =>
          import(
            './components/tunnel-information/tunnel-information.component'
          ).then((m) => m.TunnelInformationComponent),
      },
      {
        path: 'paiement',
        canActivate: [paymentGuard],
        loadComponent: () =>
          import('./components/tunnel-payment/tunnel-payment.component').then(
            (m) => m.TunnelPaymentComponent
          ),
        resolve: {
          stripe: () => loadStripe(environment.stripe.key),
          stripeClientSecret: () => inject(OrderService).fetchPaymentKey(),
        },
      },
      {
        path: 'confirmation',
        loadComponent: () =>
          import(
            './components/payment-confirmed/payment-confirmed.component'
          ).then((m) => m.PaymentConfirmedComponent),
      },
    ],
  },
  {
    path: '**',
    redirectTo: '',
  },
];
