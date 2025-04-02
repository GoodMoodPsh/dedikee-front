import { DedicationRecipient, DedicationType } from '../models/dedication';
import { EmoLabel, EmoLabelType, EmoLabelTypeMap } from '../models/emo-label';
import { LabelValue } from '../models/label-value';
import {
  DEDICATION_TYPE_LABEL_VALUES,
  RECIPIENT_LABEL_VALUES,
} from './label-values';

export const EMO_LABELS: Record<EmoLabelType, EmoLabel> = {
  birthday: {
    label: 'Anniversaire',
    emoji: '🎂',
  },
  dedikee: {
    label: 'Dedikee',
    emoji: '📣',
  },
  valentine: {
    label: 'Saint-Valentin',
    emoji: '🌹',
  },
  advice: {
    label: 'Conseil',
    emoji: '🙏',
  },
  artisticCareer: {
    label: 'Carrière artistique',
    emoji: '🎶',
  },
  sport: {
    label: 'Sport ou nutrition',
    emoji: '🏆',
  },
  goodNews: {
    label: 'Bonne nouvelle',
    emoji: '🥳',
  },
  futureParent: {
    label: 'Tu vas être parent',
    emoji: '🍼',
  },
  boyGenderReveal: {
    label: "Gender reveal: it's a boy",
    emoji: '🩵',
  },
  girlGenderReveal: {
    label: "Gender reveal: it's a girl",
    emoji: '🩷',
  },
  passedTests: {
    label: 'Réussite aux examens',
    emoji: '🎓',
  },
  proposal: {
    label: 'Demande en mariage',
    emoji: '💍',
  },
  encouragement: {
    label: 'Encouragement',
    emoji: '💪',
  },
  personalDevelopment: {
    label: 'Développement personnel',
    emoji: '😇',
  },
  career: {
    label: 'Études ou carrière',
    emoji: '📚',
  },
  forMe: {
    label: 'Pour moi',
    emoji: '😎',
  },
  forRelative: {
    label: 'Pour une connaissance',
    emoji: '💝',
  },
  email: {
    label: 'email',
    emoji: '👉',
  },
  deliveryDelay: {
    label: 'Délai de livraison',
    emoji: '💌',
  },
  orderAnother: {
    label: 'Commander une autre dedikee',
    emoji: '🤗',
  },
  createAccount: {
    label: 'Créer un compte',
    emoji: '🤩',
  },
  none: {
    label: 'Aucun',
    emoji: '🚫',
  },
  contactEmail: {
    label: 'E-mail',
    emoji: '💌',
  },
  sms: {
    label: 'SMS',
    emoji: '💬',
  },
  both: {
    label: 'Les deux',
    emoji: '️️️️️️✌',
  },
};

export const EMO_LABEL_BY_DEDICATION_TYPE: EmoLabelTypeMap<DedicationType> =
  toEmoLabelTypeMap(DEDICATION_TYPE_LABEL_VALUES);

export const EMO_LABEL_BY_RECIPIENT: EmoLabelTypeMap<DedicationRecipient> =
  toEmoLabelTypeMap(RECIPIENT_LABEL_VALUES);

function toEmoLabelTypeMap<T extends string>(
  labelValues: LabelValue<T>[]
): EmoLabelTypeMap<T> {
  return labelValues.reduce(
    (obj, { value, emoLabel }) => {
      obj[value] = emoLabel as EmoLabelType;
      return obj;
    },
    {} as Record<T, EmoLabelType>
  );
}
