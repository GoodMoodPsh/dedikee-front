import { DedicationPrice } from '../models/api';

export const DEDICATION_PRICES: Record<DedicationPrice, number> = {
  [DedicationPrice.standard]: 30,
  [DedicationPrice.withOptions]: 50,
  [DedicationPrice.premium]: 90,
};
