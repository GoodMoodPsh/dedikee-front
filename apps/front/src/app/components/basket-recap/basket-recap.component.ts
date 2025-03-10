import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  InputSignal,
  Signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { PricePipe } from '../../pipes/price.pipe';
import { BasketService } from '../../services/basket.service';
import { SubmittableInputComponent } from '../submittable-input/submittable-input.component';
import { AttachMailSvgComponent } from '../svg/attach-mail-svg.component';

@Component({
  selector: 'app-basket-recap',
  standalone: true,
  imports: [
    CommonModule,
    AttachMailSvgComponent,
    PricePipe,
    SubmittableInputComponent,
    RouterLink,
  ],
  templateUrl: './basket-recap.component.html',
  styleUrl: './basket-recap.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BasketRecapComponent {
  private readonly basketService = inject(BasketService);

  canValidate: InputSignal<boolean> = input(false);

  totalPriceExcludingTaxes: Signal<number> = computed(() =>
    this.basketService
      .items()
      .reduce(
        (price, basketItem) =>
          price + basketItem.quantity * basketItem.unitPrice,
        0
      )
  );
  totalPrice: Signal<number> = computed(
    () => this.totalPriceExcludingTaxes() * 1.2
  );
}
