import { EmoLabel, EmoLabelType } from '../models/emo-label';

export const EMO_LABELS: Record<EmoLabelType, EmoLabel> = {
  birthday: {
    label: 'Anniversaire',
    emoji: '🎂',
  },
  bigUp: {
    label: 'Big up',
    emoji: '📣',
  },
  valentine: {
    label: 'Saint-Valentin',
    emoji: '🌹',
  },
  consulting: {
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
  supporting: {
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
