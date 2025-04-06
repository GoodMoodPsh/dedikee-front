import {
  animate,
  state,
  style,
  transition,
  trigger,
} from '@angular/animations';

export const EXPAND_COLLAPSE_ANIMATION = trigger('expandCollapse', [
  state('collapsed', style({ height: '0px' })),
  state('expanded', style({ height: '*' })),
  transition('collapsed <=> expanded', animate('300ms ease-in-out')),
]);
