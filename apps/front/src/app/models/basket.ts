import { Dedication } from './api';

export enum BasketItemType {
  dedication = 'DEDICATION',
}

export interface BasketItem {
  id: string;
  type: BasketItemType;
  dedication?: Partial<Dedication>;
  quantity: number;
  unitPrice: number;
}
