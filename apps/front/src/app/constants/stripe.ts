import { Appearance, CssFontSource, CustomFontSource } from '@stripe/stripe-js';
import { StripePaymentElementOptions } from '@stripe/stripe-js/dist/stripe-js/elements/index';

const colorPrimary = getComputedStyle(window.document.body).getPropertyValue(
  '--bs-primary'
);

export const STRIPE_APPEARANCE: Appearance = {
  theme: 'stripe',
  variables: {
    colorPrimary,
    fontFamily: 'Sinkin Sans',
    fontSizeBase: '1rem',
    borderRadius: '0.5rem',
    accordionItemSpacing: '1.5rem',
  },
  rules: {
    '.Label': {
      fontFamily: 'Unbounded',
      fontSize: '0.625rem',
      fontWeight: '500',
      textTransform: 'uppercase',
      marginBottom: '1rem',
      marginTop: '1.5rem',
    },
    '.Input': {
      padding: '1.25rem 1.5rem',
      fontSize: '0.75rem',
      fontWeight: '300',
    },
    '.Error': {
      fontSize: '0.75rem',
      fontFamily: 'Sinkin Sans',
      fontWeight: '300',
    },
    '.AccordionItem': {
      backgroundColor: '#f1f1f1',
      border: 'none',
      borderRadius: '1rem',
      padding: '1.5rem',
      fontFamily: 'Sinkin Sans',
      fontWeight: '300',
    },
    '.AccordionItem--selected': {
      border: '2px solid #171717',
      backgroundColor: 'transparent',
      color: '#171717',
      fontWeight: '600',
    },
    '.RadioIcon': {
      width: '1.5rem',
    },
    '.RadioIconOuter': {
      stroke: '#ababac',
      strokeWidth: '5px',
      fill: 'white',
    },
    '.RadioIconOuter--checked': {
      stroke: '#171717',
      strokeWidth: '8px',
    },
    '.RadioIconInner': {
      r: '25',
      fill: colorPrimary,
    },
  },
};

const fontsOrigin = window.location.origin.includes('localhost')
  ? 'https://staging.dedikee.pages.dev'
  : window.location.origin;

export const STRIPE_FONTS: (CustomFontSource | CssFontSource)[] = [
  {
    cssSrc:
      'https://fonts.googleapis.com/css2?family=Unbounded:wght@200..900&display=swap',
  },
  {
    family: 'Sinkin Sans',
    src: `url(${fontsOrigin}/fonts/SinkinSans-300Light-webfont.woff)`,
    weight: '300',
  },
  {
    family: 'Sinkin Sans',
    src: `url(${fontsOrigin}/fonts/SinkinSans-400Regular-webfont.woff)`,
  },
  {
    family: 'Sinkin Sans',
    src: `url(${fontsOrigin}/fonts/SinkinSans-600SemiBold-webfont.woff)`,
    weight: '600',
  },
];

export const STRIPE_PAYMENT_ELEMENT_OPTIONS: StripePaymentElementOptions = {
  layout: {
    type: 'accordion',
    radios: true,
    defaultCollapsed: false,
  },
};
