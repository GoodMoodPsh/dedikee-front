import { CurrencyPipe, registerLocaleData } from '@angular/common';
import {
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import localeFr from '@angular/common/locales/fr';
import {
  ApplicationConfig,
  importProvidersFrom,
  LOCALE_ID,
  provideZoneChangeDetection,
} from '@angular/core';
import { provideAnimations } from '@angular/platform-browser/animations';
import {
  provideRouter,
  withComponentInputBinding,
  withInMemoryScrolling,
  withRouterConfig,
} from '@angular/router';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { provideToastr } from 'ngx-toastr';
import {
  NgxUiLoaderHttpModule,
  NgxUiLoaderModule,
  NgxUiLoaderRouterModule,
  SPINNER,
} from 'ngx-ui-loader';
import { appRoutes } from './app.routes';
import { ToastComponent } from './components/toast/toast.component';
import { PRIMARY_COLOR } from './constants/colors';

registerLocaleData(localeFr, 'fr');

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(
      appRoutes,
      withInMemoryScrolling({
        scrollPositionRestoration: 'enabled',
        anchorScrolling: 'enabled',
      }),
      withComponentInputBinding(),
      withRouterConfig({
        onSameUrlNavigation: 'reload',
      })
    ),
    provideHttpClient(withInterceptorsFromDi()),
    provideAnimations(),
    provideToastr({
      positionClass: 'toast-bottom-center',
      toastComponent: ToastComponent,
    }),
    { provide: LOCALE_ID, useValue: 'fr' },
    CurrencyPipe,
    NgbActiveModal,
    importProvidersFrom(
      NgxUiLoaderModule.forRoot({
        hasProgressBar: false,
        fgsType: SPINNER.squareJellyBox,
        fgsColor: PRIMARY_COLOR,
        fgsSize: 30,
        fastFadeOut: true,
        delay: 300,
      }),
      NgxUiLoaderRouterModule,
      NgxUiLoaderHttpModule.forRoot({
        delay: 300,
        showForeground: true,
      })
    ),
  ],
};
