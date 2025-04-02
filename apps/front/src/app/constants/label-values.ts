import { DedicationRecipient, DedicationType } from '../models/dedication';
import { LabelValue } from '../models/label-value';

export const DEDICATION_TYPE_LABEL_VALUES: LabelValue<DedicationType>[] = [
  { value: DedicationType.birthday, emoLabel: 'birthday' },
  { value: DedicationType.dedikee, emoLabel: 'dedikee' },
  { value: DedicationType.valentine, emoLabel: 'valentine' },
  { value: DedicationType.encouragement, emoLabel: 'encouragement' },
  { value: DedicationType.goodNews, emoLabel: 'goodNews' },
  { value: DedicationType.advice, emoLabel: 'advice' },
];

export const RECIPIENT_LABEL_VALUES: LabelValue<DedicationRecipient>[] = [
  {
    value: DedicationRecipient.me,
    emoLabel: 'forMe',
  },
  {
    value: DedicationRecipient.relative,
    emoLabel: 'forRelative',
  },
];
