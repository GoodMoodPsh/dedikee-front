import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  inject,
  OnDestroy,
  OnInit,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { PricePipe } from '../../pipes/price.pipe';
import { BasketService } from '../../services/basket.service';
import { HeaderService } from '../../services/header.service';
import { BasketDedikeeContentComponent } from '../basket-dedikee-content/basket-dedikee-content.component';
import { BasketRecapComponent } from '../basket-recap/basket-recap.component';
import { DedikeeWarningComponent } from '../dedikee-warning/dedikee-warning.component';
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
    BasketRecapComponent,
    BasketDedikeeContentComponent,
    DedikeeWarningComponent,
  ],
  templateUrl: './basket.component.html',
  styleUrl: './basket.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BasketComponent implements OnInit, OnDestroy {
  private headerService: HeaderService = inject(HeaderService);
  private basketService: BasketService = inject(BasketService);

  basketItems = this.basketService.items;

  ngOnInit(): void {
    this.headerService.setHeaderType('dark');
    this.headerService.setScrollEffect(true);
  }

  ngOnDestroy(): void {
    this.headerService.setHeaderType('light');
    this.headerService.setScrollEffect(false);
  }
}
