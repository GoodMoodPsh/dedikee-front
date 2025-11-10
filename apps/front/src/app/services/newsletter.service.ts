import { inject, Injectable } from '@angular/core';
import { NewsletterApiService } from './newsletter-api.service';

@Injectable({ providedIn: 'root' })
export class NewsletterService {
  private readonly newsletterApiService = inject(NewsletterApiService);

  subscribe(email: string): Promise<void> {
    return this.newsletterApiService.subscribe({ email });
  }

  subscribeToDedikeeStock(email: string): Promise<void> {
    return this.newsletterApiService.subscribeToDedikeeStock({ email });
  }
}
