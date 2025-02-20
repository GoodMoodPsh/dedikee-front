export enum DedicationType {
  birthday = 'BIRTHDAY',
  bigUp = 'BIG_UP',
  valentine = 'VALENTINE',
  encouragement = 'ENCOURAGEMENT',
  goodNews = 'GOOD_NEWS',
  advice = 'ADVICE',
}

export enum DedicationSubType {
  artisticCareer = 'ARTISTIC_CAREER',
  boyGenderReveal = 'BOY_GENDER_REVEAL',
  career = 'CAREER',
  contactEmail = 'CONTACT_EMAIL',
  createAccount = 'CREATE_ACCOUNT',
  deliveryDelay = 'DELIVERY_DELAY',
  futureParent = 'FUTURE_PARENT',
  girlGenderReveal = 'GIRL_GENDER_REVEAL',
  passedTests = 'PASSED_TESTS',
  personalDevelopment = 'PERSONAL_DEVELOPMENT',
  proposal = 'PROPOSAL',
  sport = 'SPORT',
}

export enum DedicationRecipient {
  me = 'ME',
  relative = 'RELATIVE',
}

export interface Dedication {
  id: string;
  type: DedicationType;
  subType?: DedicationSubType;
  recipient: DedicationRecipient;
  from?: string;
  to: string;
  complementaryInformation?: string;
  birthday?: string;
  age?: number;
  price: number;
}
