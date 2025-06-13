import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { lastValueFrom } from 'rxjs';
import { environment } from '../../environments/environment';
import {
  BillingInformation,
  ConfirmationOrder,
  CreateBillingInformationPayload,
  CreateOrderItemPayload,
  CreateOrderPayload,
  Order,
  OrderItem,
} from '../models/api';

interface CreateOrderItemParams {
  orderId: string;
  orderItem: CreateOrderItemPayload;
}

interface UpdateOrderItemParams extends CreateOrderItemParams {
  itemId: string;
}

interface DeleteOrderItemParams {
  orderId: string;
  itemId: string;
}

interface CreateBillingInformationParams {
  orderId: string;
  billingInformation: CreateBillingInformationPayload;
}

interface UpdateBillingInformationParams
  extends CreateBillingInformationParams {
  id: string;
}

@Injectable({
  providedIn: 'root',
})
export class OrderApiService {
  private readonly httpClient = inject(HttpClient);
  private readonly baseUrl = `${environment.apiUrl}/orders`;

  createOrder(payload: CreateOrderPayload): Promise<Order> {
    return lastValueFrom(
      this.httpClient.post<Order>(`${this.baseUrl}`, payload)
    );
  }

  createOrderItem({
    orderId,
    orderItem,
  }: CreateOrderItemParams): Promise<OrderItem> {
    return lastValueFrom(
      this.httpClient.post<OrderItem>(
        `${this.baseUrl}/${orderId}/items`,
        orderItem
      )
    );
  }

  updateOrderItem({
    orderId,
    orderItem,
    itemId,
  }: UpdateOrderItemParams): Promise<OrderItem> {
    return lastValueFrom(
      this.httpClient.put<OrderItem>(
        `${this.baseUrl}/${orderId}/items/${itemId}`,
        orderItem
      )
    );
  }

  deleteOrderItem({ orderId, itemId }: DeleteOrderItemParams): Promise<void> {
    return lastValueFrom(
      this.httpClient.delete<void>(`${this.baseUrl}/${orderId}/items/${itemId}`)
    );
  }

  createBillingInformation({
    orderId,
    billingInformation,
  }: CreateBillingInformationParams): Promise<BillingInformation> {
    return lastValueFrom(
      this.httpClient.post<BillingInformation>(
        `${this.baseUrl}/${orderId}/billing-information`,
        billingInformation
      )
    );
  }

  updateBillingInformation({
    id,
    orderId,
    billingInformation,
  }: UpdateBillingInformationParams): Promise<BillingInformation> {
    return lastValueFrom(
      this.httpClient.put<BillingInformation>(
        `${this.baseUrl}/${orderId}/billing-information/${id}`,
        billingInformation
      )
    );
  }

  fetchPaymentKey(orderId: string): Promise<string> {
    return lastValueFrom(
      this.httpClient.get(`${this.baseUrl}/${orderId}/payment-key`, {
        responseType: 'text',
      })
    );
  }

  fetchConfirmationOrder(paymentId: string): Promise<ConfirmationOrder> {
    return lastValueFrom(
      this.httpClient.get<ConfirmationOrder>(
        `${environment.apiUrl}/confirmation-order`,
        {
          params: { paymentId },
        }
      )
    );
  }
}
