import { inject, Injectable } from '@angular/core';
import {
  BillingInformation,
  ConfirmationOrder,
  CreateOrderItemPayload,
  CreateOrderItemPayloadType,
  CreateOrderPayload,
  OrderItem,
} from '../models/api';
import { BasketService } from './basket.service';
import { OrderApiService } from './order-api.service';

type PutOrderItemPayload = CreateOrderItemPayload & { id?: string };

const ORDER_ITEM_STORAGE_KEY = 'order-item';

@Injectable({ providedIn: 'root' })
export class OrderService {
  private readonly basketService = inject(BasketService);
  private readonly orderApiService = inject(OrderApiService);

  private orderId = '';
  private savedBillingInformation?: BillingInformation;

  fetchPaymentKey(): Promise<string> {
    if (!this.orderId) {
      throw new Error('Order id must be provided');
    }

    return this.orderApiService.fetchPaymentKey(this.orderId);
  }

  get hasOrderId(): boolean {
    return !!this.orderId;
  }

  get billingInformation(): BillingInformation | undefined {
    return this.savedBillingInformation;
  }

  fetchConfirmationOrder(paymentId: string): Promise<ConfirmationOrder> {
    return this.orderApiService.fetchConfirmationOrder(paymentId);
  }

  clear(): void {
    this.orderId = '';
    this.savedBillingInformation = undefined;
    this.basketService.clear();
  }

  private async createOrder(orderItem: PutOrderItemPayload): Promise<void> {
    const { type, quantity, dedication } = orderItem;
    const payload: CreateOrderPayload = {
      items: [
        {
          type: type as unknown as CreateOrderItemPayloadType,
          quantity,
          dedication,
        },
      ],
    };

    const createdOrder = await this.orderApiService.createOrder(payload);
    const { items } = createdOrder;

    this.basketService.add(items[0]);

    this.orderId = createdOrder.id;
  }

  private async updateOrderItem(
    putOrderItemPayload: PutOrderItemPayload
  ): Promise<void> {
    const { id, ...orderItem } = putOrderItemPayload;
    const updatedItem = await this.orderApiService.updateOrderItem({
      orderId: this.orderId,
      itemId: id as string,
      orderItem,
    });

    this.basketService.update(updatedItem);
  }

  private async addOrderItem(
    putOrderItemPayload: PutOrderItemPayload
  ): Promise<void> {
    const { id, ...orderItem } = putOrderItemPayload;
    const addedItem = await this.orderApiService.createOrderItem({
      orderId: this.orderId,
      orderItem,
    });
    this.basketService.add(addedItem);
  }

  async putItemIntoOrder(
    putOrderItemPayload: PutOrderItemPayload
  ): Promise<void> {
    if (!this.hasOrderId) {
      await this.createOrder(putOrderItemPayload);
    } else if (putOrderItemPayload.id) {
      await this.updateOrderItem(putOrderItemPayload);
    } else {
      await this.addOrderItem(putOrderItemPayload);
    }
  }

  storeTemporaryOrderItem(orderItem: PutOrderItemPayload) {
    localStorage.setItem(ORDER_ITEM_STORAGE_KEY, JSON.stringify(orderItem));
  }

  retrieveTemporaryOrderItem(): OrderItem | undefined {
    const stored = localStorage.getItem(ORDER_ITEM_STORAGE_KEY);
    return stored ? (JSON.parse(stored) as OrderItem) : undefined;
  }

  clearTemporaryOrderItem(): void {
    localStorage.removeItem(ORDER_ITEM_STORAGE_KEY);
  }

  async deleteOrderItem(itemId: string): Promise<void> {
    await this.orderApiService.deleteOrderItem({
      orderId: this.orderId,
      itemId,
    });
    this.basketService.delete(itemId);
  }

  async saveBillingInformation(
    billingInformation: BillingInformation
  ): Promise<void> {
    let savedBillingInformation;
    const { id, ...payload } = billingInformation;

    if (id) {
      savedBillingInformation =
        await this.orderApiService.updateBillingInformation({
          orderId: this.orderId,
          id,
          billingInformation: payload,
        });
    } else {
      savedBillingInformation =
        await this.orderApiService.createBillingInformation({
          orderId: this.orderId,
          billingInformation: payload,
        });
    }

    this.savedBillingInformation = savedBillingInformation;
  }
}
