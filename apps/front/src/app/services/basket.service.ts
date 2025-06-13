import {
  computed,
  Injectable,
  Signal,
  signal,
  WritableSignal,
} from '@angular/core';
import { OrderItem } from '../models/api';

@Injectable({
  providedIn: 'root',
})
export class BasketService {
  private writableItems: WritableSignal<OrderItem[]> = signal([]);

  isBasketFilled: Signal<boolean> = computed(
    () => !!this.writableItems().length
  );

  items: Signal<OrderItem[]> = this.writableItems.asReadonly();

  add(item: OrderItem): void {
    this.writableItems.set([...this.writableItems(), item]);
  }

  update(item: OrderItem): void {
    this.writableItems.set(
      this.writableItems().map((orderItem) =>
        orderItem.id === item.id ? item : orderItem
      )
    );
  }

  delete(id: string): void {
    this.writableItems.set(
      this.writableItems().filter((item) => item.id !== id)
    );
  }

  getOrderItemByDedication(dedicationId: string): OrderItem {
    const item = this.writableItems().find(
      (orderItem) => orderItem.dedication?.id === dedicationId
    );

    if (!item) {
      throw new Error('Item Not Found');
    }

    return item;
  }

  clear(): void {
    this.writableItems.set([]);
  }
}
