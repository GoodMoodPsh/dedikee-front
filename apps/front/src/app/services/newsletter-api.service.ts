import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { lastValueFrom } from 'rxjs';
import { environment } from '../../environments/environment';
import { SubscribeToNewsletterPayload } from '../models/api';

@Injectable({ providedIn: 'root' })
export class NewsletterApiService {
  private readonly httpClient = inject(HttpClient);
  private readonly baseUrl = `${environment.apiUrl}/newsletters`;

  subscribe(payload: SubscribeToNewsletterPayload): Promise<void> {
    return lastValueFrom(
      this.httpClient.post<void>(`${this.baseUrl}/subscribe`, payload)
    );
  }

  subscribeToDedikeeStock(
    payload: SubscribeToNewsletterPayload
  ): Promise<void> {
    return lastValueFrom(
      this.httpClient.post<void>(`${this.baseUrl}/dedikee-stock`, payload)
    );
  }
}
