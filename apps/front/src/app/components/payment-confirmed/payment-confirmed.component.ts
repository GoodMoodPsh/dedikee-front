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
import { RouterLink } from '@angular/router';
import { MessageCardWithAbsoluteImgComponent } from '../message-card-with-absolute-img/message-card-with-absolute-img.component';
import { CommonModule } from '@angular/common';

const MAXIMUM_RECIPIENTS_TO_DISPLAY = 2;

@Component({
  selector: 'app-payment-confirmed',
  standalone: true,
  imports: [EmoLabelComponent, NgbTooltip, MessageCardWithAbsoluteImgComponent,RouterLink,CommonModule],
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
  isAuthenticated = signal(false);

  ngOnInit(): void {
    this.orderService.clear();

    const authUser = localStorage.getItem('auth_user');
    const userId = localStorage.getItem('userId');
    const email = localStorage.getItem('email');

    this.isAuthenticated.set(!!authUser && !!userId && !!email);
  }
}
