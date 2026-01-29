import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, Route, Router } from '@angular/router';
import { loadStripe } from '@stripe/stripe-js/pure/index';
import { environment } from '../environments/environment';
import { availableOrderGuard } from './guards/available-order.guard';
import { AvailabilityService } from './services/availability.service';
import { BasketService } from './services/basket.service';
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
        resolve: {
          areDedicationsAvailable: () =>
            inject(AvailabilityService).fetchDedicationsAvailability(),
          orderItem: () => inject(OrderService).retrieveTemporaryOrderItem(),
        },
        runGuardsAndResolvers: 'always',
      },
      {
        path: ':id',
        resolve: {
          orderItem: (route: ActivatedRouteSnapshot) => {
            const basketService = inject(BasketService);
            const router = inject(Router);

            try {
              return basketService.getOrderItemByDedication(route.params['id']);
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
      {
        path: ':dedicationId/telechargement',
        loadComponent: () =>
          import(
            './components/dedikee-download/dedikee-download.component'
          ).then((m) => m.DedikeeDownloadComponent),
        resolve: {
          dedication: (route: ActivatedRouteSnapshot) => {
            const dedicationService = inject(DedicationService);
            return dedicationService.getFinalizedDedication(
              route.params['dedicationId']
            );
          },
        },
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
        canActivate: [availableOrderGuard],
        loadComponent: () =>
          import(
            './components/tunnel-information/tunnel-information.component'
          ).then((m) => m.TunnelInformationComponent),
      },
      {
        path: 'paiement',
        canActivate: [availableOrderGuard],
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
        resolve: {
          order: (route: ActivatedRouteSnapshot) => {
            const orderService = inject(OrderService);
            const { payment_intent } = route.queryParams;
            return orderService.fetchConfirmationOrder(payment_intent);
          },
        },
      },
    ],
  },
  {
    path: 'charte-ethique',
    loadComponent: () =>
      import('./components/ethical-charter/ethical-charter.component').then(
        (m) => m.EthicalCharterComponent
      ),
  },
  {
    path: 'cgv',
    loadComponent: () =>
      import('./components/cgv/cgv.component').then((m) => m.CgvComponent),
  },
  {
    path: 'cgu',
    loadComponent: () =>
      import('./components/cgu/cgu.component').then((m) => m.CguComponent),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
