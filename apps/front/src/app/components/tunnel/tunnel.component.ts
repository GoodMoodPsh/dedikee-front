import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  OnDestroy,
  OnInit,
  Signal,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import {
  NavigationEnd,
  Router,
  RouterLink,
  RouterOutlet,
} from '@angular/router';
import { filter, map, startWith } from 'rxjs';
import { HeaderService } from '../../services/header.service';
import { BasketRecapComponent } from '../basket-recap/basket-recap.component';
import { DedikeeWarningComponent } from '../dedikee-warning/dedikee-warning.component';
import { LogoSvgComponent } from '../svg/logo-svg.component';
import { MessageCardComponent } from "../message-card/message-card.component";
import { BasketRecapConfComponent } from "../basket-recap-conf/basket-recap-conf.component";

interface Step {
  label: string;
  path: string;
  isActive: boolean;
}

@Component({
  selector: 'app-tunnel',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    RouterLink,
    LogoSvgComponent,
    BasketRecapConfComponent,
    DedikeeWarningComponent,
    MessageCardComponent,
    BasketRecapConfComponent
],
  templateUrl: './tunnel.component.html',
  styleUrl: './tunnel.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TunnelComponent implements OnInit, OnDestroy {
  private readonly headerService = inject(HeaderService);
  private readonly router = inject(Router);

  private url: Signal<string | undefined> = toSignal(
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map((event) => event.url),
      startWith(this.router.url)
    )
  );
  isInformationStep(): boolean {
  return this.router.url.includes('/ma-commande/mes-informations');
}

  steps: Signal<Step[]> = computed(() => {
    const url = this.url();

    return [
      {
        label: 'Panier',
        path: '',
      },
      {
        label: 'Informations',
        path: 'ma-commande/mes-informations',
      },
      {
        label: 'Paiement',
        path: 'ma-commande/paiement',
      },
      {
        label: 'Résumé',
        path: 'ma-commande/confirmation',
      },
    ].map((s) => ({
      ...s,
      isActive: !!(s.path && url?.includes(s.path)),
    }));
  });

  isConfirmation: Signal<boolean> = computed(
    () => !!this.url()?.includes('ma-commande/confirmation')
  );

  ngOnInit() {
    this.headerService.setIsVisible(false);
  }

  ngOnDestroy() {
    this.headerService.setIsVisible(true);
  }
}
