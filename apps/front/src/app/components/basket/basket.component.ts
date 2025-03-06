import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  OnDestroy,
  OnInit,
  signal,
  Signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  EMO_LABEL_BY_DEDICATION_TYPE,
  EMO_LABEL_BY_RECIPIENT,
} from '../../constants/emo-labels';
import { DedicationRecipient, DedicationType } from '../../models/dedication';
import { EmoLabelTypeMap } from '../../models/emo-label';
import { PricePipe } from '../../pipes/price.pipe';
import { BasketService } from '../../services/basket.service';
import { HeaderService } from '../../services/header.service';
import { EmoLabelComponent } from '../emo-label/emo-label.component';
import { MessageCardComponent } from '../message-card/message-card.component';
import { SubmittableInputComponent } from '../submittable-input/submittable-input.component';
import { AttachMailSvgComponent } from '../svg/attach-mail-svg.component';

@Component({
  selector: 'app-basket',
  standalone: true,
  imports: [
    CommonModule,
    PricePipe,
    EmoLabelComponent,
    RouterLink,
    MessageCardComponent,
    SubmittableInputComponent,
    AttachMailSvgComponent,
  ],
  templateUrl: './basket.component.html',
  styleUrl: './basket.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BasketComponent implements OnInit, OnDestroy {
  private headerService: HeaderService = inject(HeaderService);
  private basketService: BasketService = inject(BasketService);

  basketItems = this.basketService.items;
  emoLabelByDedicationType: Signal<EmoLabelTypeMap<DedicationType>> = signal(
    EMO_LABEL_BY_DEDICATION_TYPE
  );
  emoLabelByRecipient: Signal<EmoLabelTypeMap<DedicationRecipient>> = signal(
    EMO_LABEL_BY_RECIPIENT
  );
  totalPriceExcludingTaxes: Signal<number> = computed(() =>
    this.basketItems().reduce(
      (price, basketItem) => price + basketItem.quantity * basketItem.unitPrice,
      0
    )
  );
  totalPrice: Signal<number> = computed(
    () => this.totalPriceExcludingTaxes() * 1.2
  );

  ngOnInit(): void {
    this.headerService.setHeaderType('dark');
    this.headerService.setScrollEffect(true);
  }

  ngOnDestroy(): void {
    this.headerService.setHeaderType('light');
    this.headerService.setScrollEffect(false);
  }

  protected readonly DedicationType = DedicationType;
}
