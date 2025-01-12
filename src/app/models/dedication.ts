export enum DedicationType {
  birthday = 'BIRTHDAY',
}

export enum DedicationRecipient {
  me = 'ME',
  relative = 'RELATIVE',
}

export interface Dedication {
  id: string;
  dedicationType: DedicationType;
  dedicationRecipient: DedicationRecipient;
  from?: string;
  to: string;
  message: string;
  complementaryInformation?: string;
}
