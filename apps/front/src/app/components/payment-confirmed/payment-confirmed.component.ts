import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  InputSignal,
  OnInit,
  signal,
  Signal,
} from '@angular/core';
import { NgbTooltip } from '@ng-bootstrap/ng-bootstrap';
import { EMO_LABEL_BY_RECIPIENT } from '../../constants/emo-labels';
import {
  ConfirmationOrder,
  ConfirmationOrderDedication,
} from '../../models/api';
import { OrderService } from '../../services/order.service';
import { EmoLabelComponent } from '../emo-label/emo-label.component';
import { MessageCardWithAbsoluteImgComponent } from '../message-card-with-absolute-img/message-card-with-absolute-img.component';

const MAXIMUM_RECIPIENTS_TO_DISPLAY = 2;

@Component({
  selector: 'app-payment-confirmed',
  standalone: true,
  imports: [
    CommonModule,
    EmoLabelComponent,
    NgbTooltip,
    MessageCardWithAbsoluteImgComponent,
  ],
  templateUrl: './payment-confirmed.component.html',
  styleUrls: ['./payment-confirmed.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PaymentConfirmedComponent implements OnInit {
  private readonly orderService = inject(OrderService);

  order: InputSignal<ConfirmationOrder> = input.required();

  firstDedications: Signal<ConfirmationOrderDedication[]> = computed(() =>
    this.order().dedications.filter(
      (_, idx) => idx < MAXIMUM_RECIPIENTS_TO_DISPLAY
    )
  );

  additionalDedications: Signal<ConfirmationOrderDedication[]> = computed(() =>
    this.order().dedications.filter(
      (_, idx) => idx >= MAXIMUM_RECIPIENTS_TO_DISPLAY
    )
  );

  emoLabelByRecipient = signal(EMO_LABEL_BY_RECIPIENT);

  ngOnInit() {
    this.orderService.clear();
  }
}
