import {
  computed,
  inject,
  Injectable,
  Signal,
  signal,
  WritableSignal,
} from '@angular/core';
import { nanoid } from 'nanoid';
import { DEDICATION_PRICES } from '../constants/dedications';
import { groupById } from '../functions/object';
import { Dedication, OrderItem, OrderItemType } from '../models/api';
import { DedicationService } from './dedication.service';

@Injectable({
  providedIn: 'root',
})
export class BasketService {
  private dedicationService = inject(DedicationService);
  private writableItems: WritableSignal<OrderItem[]> = signal([]);

  isBasketFilled: Signal<boolean> = computed(
    () => !!this.writableItems().length
  );

  items: Signal<OrderItem[]> = computed(() => {
    const items = this.writableItems();
    const dedications = this.dedicationService.dedications();
    const dedicationsById = groupById(dedications);

    return items.map((item) => {
      const dedication = dedicationsById[item.dedication?.id as string];

      if (dedication) {
        return {
          ...item,
          dedication,
          unitPrice: DEDICATION_PRICES[dedication.price],
        };
      }

      return item;
    });
  });

  add(item: OrderItem): void {
    this.writableItems.set([...this.writableItems(), item]);
  }

  putDedicationIntoBasket(dedication: Dedication): void {
    if (dedication.id) {
      this.updateDedicationInBasket(dedication);
    } else {
      this.addDedicationIntoBasket(dedication);
    }
  }

  deleteItem(id: string): void {
    const item = this.writableItems().find(
      (item) => item.id === id
    ) as OrderItem;

    if (item.dedication) {
      this.dedicationService.delete(item.dedication.id);
    }

    this.writableItems.set(
      this.writableItems().filter((item) => item.id !== id)
    );
  }

  private addDedicationIntoBasket(dedication: Dedication): void {
    const dedicationId = nanoid();
    const item = {
      id: nanoid(),
      type: OrderItemType.dedication,
      quantity: 1,
      dedication: { id: dedicationId },
      unitPrice: DEDICATION_PRICES[dedication.price],
    };

    this.dedicationService.addDedication({ ...dedication, id: dedicationId });
    this.add(item as OrderItem);
  }

  private updateDedicationInBasket(dedication: Dedication): void {
    this.dedicationService.updateDedication(dedication);
    this.writableItems.update((items) =>
      items.map((item) =>
        item.dedication?.id === dedication.id
          ? {
              ...item,
              unitPrice: DEDICATION_PRICES[dedication.price],
            }
          : item
      )
    );
  }
}
