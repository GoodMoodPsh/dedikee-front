import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  InputSignal,
  signal,
  Signal,
  WritableSignal,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { debounceTime, fromEvent, map, startWith } from 'rxjs';
import { EXPAND_COLLAPSE_ANIMATION } from '../../constants/animations';
import { OrderItem } from '../../models/api';
import { PricePipe } from '../../pipes/price.pipe';
import { BasketService } from '../../services/basket.service';
import { AttachMailSvgComponent } from '../svg/attach-mail-svg.component';
import { SubmittableInputCodeComponent } from '../submittable-input-code/submittable-input-code.component';

const MD_BREAKPOINT = 768;

@Component({
  selector: 'app-basket-recap-conf',
  standalone: true,
  imports: [
    CommonModule,
    AttachMailSvgComponent,
    PricePipe,
    RouterLink,
    SubmittableInputCodeComponent,
  ],
  templateUrl: './basket-recap-conf.component.html',
  styleUrl: './basket-recap-conf.component.scss',
  animations: [EXPAND_COLLAPSE_ANIMATION],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BasketRecapConfComponent {
  private readonly basketService = inject(BasketService);

  readonly papypalUrl = '/images/jpg/PayPal.png';

  isCollapsible: InputSignal<boolean> = input(false);
  canValidate: InputSignal<boolean> = input(false);
  withItems: InputSignal<boolean> = input(false);

  isContentVisible: WritableSignal<boolean> = signal(false);

  items: Signal<OrderItem[]> = this.basketService.items;

  totalPrice: Signal<number> = computed(() =>
    this.items().reduce(
      (price, basketItem) => price + basketItem.quantity * basketItem.unitPrice,
      0
    )
  );

  totalPriceExcludingTaxes: Signal<number> = computed(() => this.totalPrice() / 1.2);

  private windowWidth: Signal<number | undefined> = toSignal(
    fromEvent(window, 'resize').pipe(
      debounceTime(300),
      map(() => window.innerWidth),
      startWith(window.innerWidth)
    )
  );

  canToggle: Signal<boolean> = computed(() => {
    const isCollapsible = this.isCollapsible();
    const windowWidth = this.windowWidth() as number;
    return isCollapsible && windowWidth <= MD_BREAKPOINT;
  });

  mapDedicationTypeLabel(
    type: NonNullable<OrderItem['dedication']>['type'] | null | undefined
  ): string {
    switch (type) {
      case 'BIRTHDAY':
        return ' Souhaiter un anniversaire';
      case 'VALENTINE':
        return ' Saint-Valentin';
      case 'ENCOURAGEMENT':
        return ' Envoyer un encouragement';
      case 'GOOD_NEWS':
        return ' Annoncer une bonne nouvelle';
      case 'ADVICE':
        return ' Demander un conseil';
      case 'DEDIKEE':
        return ' Dedikee';
      default:
        return type ?? '';
    }
  }

  toggleRecap(): void {
  if (this.canToggle()) {
    this.isContentVisible.update((value) => !value);
  }
}
}