import {
  inject,
  Injectable,
  Signal,
  signal,
  WritableSignal,
} from '@angular/core';
import { nanoid } from 'nanoid';
import { BasketItem, BasketItemType } from '../models/basket';
import { Dedication } from '../models/dedication';
import { DedicationService } from './dedication.service';

@Injectable({
  providedIn: 'root',
})
export class BasketService {
  private items: WritableSignal<BasketItem[]> = signal([]);
  private dedicationService = inject(DedicationService);

  basketItems: Signal<BasketItem[]> = this.items.asReadonly();

  add(item: BasketItem): void {
    this.items.set([...this.items(), item]);
  }

  addDedicationToBasket(dedication: Dedication): void {
    this.dedicationService.addDedication(dedication);
    const item = {
      id: nanoid(),
      type: BasketItemType.dedication,
      quantity: 1,
      dedicationId: dedication.id,
      unitPrice: dedication.price,
    };
    this.add(item);
    console.log(this.basketItems());
  }
}
