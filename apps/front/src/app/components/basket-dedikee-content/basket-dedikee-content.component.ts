import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  InputSignal,
  Signal,
} from '@angular/core';
import {
  EMO_LABEL_BY_DEDICATION_TYPE,
  EMO_LABEL_BY_RECIPIENT,
} from '../../constants/emo-labels';
import { Dedication } from '../../models/dedication';
import { EmoLabelType } from '../../models/emo-label';
import { EmoLabelComponent } from '../emo-label/emo-label.component';

@Component({
  selector: 'app-basket-dedikee-content',
  standalone: true,
  imports: [CommonModule, EmoLabelComponent],
  templateUrl: './basket-dedikee-content.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BasketDedikeeContentComponent {
  dedication: InputSignal<Dedication> = input.required();

  dedicationTypeEmoLabel: Signal<EmoLabelType> = computed(
    () => EMO_LABEL_BY_DEDICATION_TYPE[this.dedication().type]
  );
  recipientEmoLabel: Signal<EmoLabelType> = computed(
    () => EMO_LABEL_BY_RECIPIENT[this.dedication().recipient]
  );
}
