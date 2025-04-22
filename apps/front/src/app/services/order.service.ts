import { inject, Injectable } from '@angular/core';
import {
  CreateDedicationPayload,
  CreateDedicationPayloadRecipient,
  CreateDedicationPayloadSubType,
  CreateDedicationPayloadType,
  CreateOrderItemPayloadType,
  CreateOrderPayload,
  Dedication,
} from '../models/api';
import { BasketService } from './basket.service';
import { OrderApiService } from './order-api.service';

@Injectable({ providedIn: 'root' })
export class OrderService {
  private readonly basketService = inject(BasketService);
  private readonly orderApiService = inject(OrderApiService);

  private orderId = '';

  fetchPaymentKey(): Promise<string> {
    if (!this.orderId) {
      throw new Error('Order id must be provided');
    }

    return this.orderApiService.fetchPaymentKey(this.orderId);
  }

  get hasOrderId(): boolean {
    return !!this.orderId;
  }

  async createOrder() {
    const basketItems = this.basketService.items();
    const payload: CreateOrderPayload = {
      items: basketItems.map(({ type, quantity, dedication }) => ({
        type: type as unknown as CreateOrderItemPayloadType,
        quantity,
        dedication: dedicationToCreateDedication(dedication),
      })),
    };

    const createdOrder = await this.orderApiService.createOrder(payload);

    this.orderId = createdOrder.id;
    console.log('createdOrder', createdOrder);
  }
}

function dedicationToCreateDedication(
  dedication?: Dedication
): CreateDedicationPayload | undefined {
  if (!dedication) {
    return undefined;
  }

  const {
    id,
    createdAt,
    price,
    type,
    subType,
    recipient,
    ...remainingDedication
  } = dedication;

  return {
    type: type as unknown as CreateDedicationPayloadType,
    subType: subType as unknown as CreateDedicationPayloadSubType,
    recipient: recipient as unknown as CreateDedicationPayloadRecipient,
    ...remainingDedication,
  };
}
