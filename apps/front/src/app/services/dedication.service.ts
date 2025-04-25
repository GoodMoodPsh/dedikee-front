import { Injectable, Signal, signal, WritableSignal } from '@angular/core';
import { Dedication } from '../models/api';

@Injectable({
  providedIn: 'root',
})
export class DedicationService {
  private writableDedications: WritableSignal<Dedication[]> = signal([]);

  dedications: Signal<Dedication[]> = this.writableDedications.asReadonly();

  addDedication(dedication: Dedication): void {
    this.writableDedications.set([...this.writableDedications(), dedication]);
  }

  get(id: string): Dedication {
    const dedication = this.writableDedications().find(
      (dedication) => dedication.id === id
    );

    if (!dedication) {
      throw new Error('Dedication not found.');
    }

    return dedication;
  }

  updateDedication(dedication: Dedication): void {
    this.writableDedications.update((dedications) =>
      dedications.map((currentDedication) =>
        currentDedication.id === dedication.id ? dedication : currentDedication
      )
    );
  }

  delete(id: string): void {
    this.writableDedications.set(
      this.writableDedications().filter((dedication) => dedication.id !== id)
    );
  }
}
