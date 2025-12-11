import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { lastValueFrom } from 'rxjs';
import { environment } from '../../environments/environment';
import { FinalizedDedication } from '../models/api';

@Injectable({ providedIn: 'root' })
export class DedicationApiService {
  private readonly httpClient = inject(HttpClient);
  private readonly baseUrl = `${environment.apiUrl}/dedications`;

  getFinalizedDedication(id: string): Promise<FinalizedDedication> {
    return lastValueFrom(
      this.httpClient.get<FinalizedDedication>(
        `${this.baseUrl}/${id}/finalized`
      )
    );
  }
}
