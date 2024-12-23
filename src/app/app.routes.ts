import { Route } from '@angular/router';

export const appRoutes: Route[] = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () =>
      import('./components/home/home.component').then((m) => m.HomeComponent),
  },
  {
    path: 'ma-dedicace',
    loadComponent: () =>
      import('./components/my-dedication/my-dedication.component').then(
        (m) => m.MyDedicationComponent
      ),
  },
];
