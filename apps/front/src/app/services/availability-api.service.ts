import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { lastValueFrom } from 'rxjs';
import { environment } from '../../environments/environment';
import { Availability } from '../models/api';

@Injectable({ providedIn: 'root' })
export class AvailabilityApiService {
  private readonly httpClient = inject(HttpClient);
  private readonly baseUrl = `${environment.apiUrl}/availabilities`;

  fetchDedicationsAvailability(): Promise<Availability> {
    return lastValueFrom(
      this.httpClient.get<Availability>(`${this.baseUrl}/dedications`)
    );
  }
}
