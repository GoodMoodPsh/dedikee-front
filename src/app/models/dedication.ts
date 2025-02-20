export enum DedicationType {
  birthday = 'BIRTHDAY',
  bigUp = 'BIG_UP',
  valentine = 'VALENTINE',
  encouragement = 'ENCOURAGEMENT',
  goodNews = 'GOOD_NEWS',
  advice = 'ADVICE',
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
  complementaryInformation?: string;
  birthday?: string;
  age?: number;
  price: number;
}
