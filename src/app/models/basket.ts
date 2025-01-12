export enum BasketItemType {
  dedication = 'DEDICATION',
}

export interface BasketItem {
  id: string;
  type: BasketItemType;
  dedicationId?: string;
  quantity: number;
  unitPrice: number;
}
