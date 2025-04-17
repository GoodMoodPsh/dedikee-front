import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { lastValueFrom } from 'rxjs';
import { environment } from '../../environments/environment';
import { CreateOrderPayload, Order } from '../models/api';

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
}
