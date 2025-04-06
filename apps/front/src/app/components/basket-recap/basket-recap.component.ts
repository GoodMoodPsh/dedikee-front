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
import { BasketItem } from '../../models/basket';
import { PricePipe } from '../../pipes/price.pipe';
import { BasketService } from '../../services/basket.service';
import { BasketDedikeeContentComponent } from '../basket-dedikee-content/basket-dedikee-content.component';
import { ExpandButtonComponent } from '../expand-button/expand-button.component';
import { SubmittableInputComponent } from '../submittable-input/submittable-input.component';
import { AttachMailSvgComponent } from '../svg/attach-mail-svg.component';
import { ChevronSvgComponent } from '../svg/chevron-svg.component';

const MD_BREAKPOINT = 768;

@Component({
  selector: 'app-basket-recap',
  standalone: true,
  imports: [
    CommonModule,
    AttachMailSvgComponent,
    PricePipe,
    SubmittableInputComponent,
    RouterLink,
    ChevronSvgComponent,
    BasketDedikeeContentComponent,
    ExpandButtonComponent,
  ],
  templateUrl: './basket-recap.component.html',
  styleUrl: './basket-recap.component.scss',
  animations: [EXPAND_COLLAPSE_ANIMATION],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BasketRecapComponent {
  private readonly basketService = inject(BasketService);

  isCollapsible: InputSignal<boolean> = input(false);
  canValidate: InputSignal<boolean> = input(false);
  withItems: InputSignal<boolean> = input(false);

  isContentVisible: WritableSignal<boolean> = signal(false);
  totalPrice: Signal<number> = computed(() =>
    this.basketService
      .items()
      .reduce(
        (price, basketItem) =>
          price + basketItem.quantity * basketItem.unitPrice,
        0
      )
  );
  totalPriceExcludingTaxes: Signal<number> = computed(
    () => this.totalPrice() / 1.2
  );
  items: Signal<BasketItem[]> = this.basketService.items;

  private windowWidth: Signal<number | undefined> = toSignal(
    fromEvent(window, 'resize').pipe(
      debounceTime(500),
      map(() => window.innerWidth),
      startWith(window.innerWidth)
    )
  );

  canToggle: Signal<boolean> = computed(() => {
    const isCollapsible = this.isCollapsible();
    const windowWidth = this.windowWidth() as number;

    return isCollapsible && windowWidth <= MD_BREAKPOINT;
  });
}
