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

  fetchPaymentKey(): Promise<string> {
    // TODO: fetch payment key
    // next key pi_3RDfJvE9qlmL6Zbj1uZWhoOz_secret_U15ncBY6wQ7YCDjtKLiiiW3LH
    return Promise.resolve(
      'pi_3RDXoxE9qlmL6Zbj1kGlqjAN_secret_DSL4C1m8eTXdKpbT8kJVOJxD5'
    );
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
