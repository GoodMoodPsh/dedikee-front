import { Injectable, Signal, signal, WritableSignal } from '@angular/core';
import { BasketItem } from '../models/basket';

@Injectable({
  providedIn: 'root',
})
export class BasketService {
  private items: WritableSignal<BasketItem[]> = signal([]);

  basketItems: Signal<BasketItem[]> = this.items.asReadonly();

  add(item: BasketItem): void {
    this.items.set([...this.items(), item]);
  }
}
