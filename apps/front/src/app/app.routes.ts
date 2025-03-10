import { Route } from '@angular/router';

export const appRoutes: Route[] = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () =>
      import('./components/home/home.component').then((m) => m.HomeComponent),
  },
  {
    path: 'ma-dedikee',
    loadComponent: () =>
      import('./components/my-dedication/my-dedication.component').then(
        (m) => m.MyDedicationComponent
      ),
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
    ],
  },
  {
    path: '**',
    redirectTo: '',
  },
];
