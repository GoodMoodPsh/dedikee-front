import { DedicationRecipient, DedicationType } from './dedication';

export interface BasketItem {
  id: string;
  dedicationType: DedicationType;
  dedicationRecipient: DedicationRecipient;
  from?: string;
  to: string;
  message: string;
  complementaryInformation?: string;
}
