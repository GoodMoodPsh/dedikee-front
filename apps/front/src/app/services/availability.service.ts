import { inject, Injectable } from '@angular/core';
import { AvailabilityApiService } from './availability-api.service';

@Injectable({ providedIn: 'root' })
export class AvailabilityService {
  private readonly availabilityApiService = inject(AvailabilityApiService);

  async fetchDedicationsAvailability(): Promise<boolean> {
    const { available } =
      await this.availabilityApiService.fetchDedicationsAvailability();
    return available;
  }
}
