import { inject, Injectable } from '@angular/core';
import { FinalizedDedication } from '../models/api';
import { DedicationApiService } from './dedication-api.service';

@Injectable({ providedIn: 'root' })
export class DedicationService {
  private readonly dedicationApiService = inject(DedicationApiService);

  getFinalizedDedication(id: string): Promise<FinalizedDedication> {
    return this.dedicationApiService.getFinalizedDedication(id);
  }
}
