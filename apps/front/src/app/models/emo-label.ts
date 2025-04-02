export interface EmoLabel {
  label: string;
  emoji: string;
}

export type EmoLabelType =
  | 'advice'
  | 'artisticCareer'
  | 'dedikee'
  | 'birthday'
  | 'both'
  | 'boyGenderReveal'
  | 'career'
  | 'contactEmail'
  | 'createAccount'
  | 'deliveryDelay'
  | 'email'
  | 'encouragement'
  | 'forMe'
  | 'forRelative'
  | 'futureParent'
  | 'girlGenderReveal'
  | 'goodNews'
  | 'none'
  | 'orderAnother'
  | 'passedTests'
  | 'personalDevelopment'
  | 'proposal'
  | 'sms'
  | 'sport'
  | 'valentine';

export type EmoLabelTypeMap<T extends string> = Record<T, EmoLabelType>;
