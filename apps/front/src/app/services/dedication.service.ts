import { Injectable, Signal, signal, WritableSignal } from '@angular/core';
import { Dedication } from '../models/dedication';

@Injectable({
  providedIn: 'root',
})
export class DedicationService {
  private writableDedications: WritableSignal<Dedication[]> = signal([]);

  dedications: Signal<Dedication[]> = this.writableDedications.asReadonly();

  addDedication(dedication: Dedication): void {
    this.writableDedications.set([...this.writableDedications(), dedication]);
    console.log(this.writableDedications());
  }
}
