import { EmoLabelType } from './emo-label';

export interface LabelValue<T = unknown> {
  label?: string;
  emoLabel?: EmoLabelType;
  value: T;
  disabled?: boolean;
}
