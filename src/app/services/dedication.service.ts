import { Injectable } from '@angular/core';
import { Dedication } from '../models/dedication';

@Injectable({
  providedIn: 'root',
})
export class DedicationService {
  private dedications: Record<string, Dedication> = {};

  addDedication(dedication: Dedication): void {
    console.log(dedication);
    this.dedications[dedication.id] = dedication;
  }
}
