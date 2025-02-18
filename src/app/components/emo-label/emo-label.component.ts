import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  InputSignal,
  Signal,
} from '@angular/core';
import { EMO_LABELS } from '../../constants/emo-labels';
import { EmoLabel, EmoLabelType } from '../../models/emo-label';

@Component({
  selector: 'app-emo-label',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './emo-label.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EmoLabelComponent {
  name: InputSignal<EmoLabelType | undefined> = input();

  emoLabel: Signal<EmoLabel | undefined> = computed(() => {
    const name = this.name();
    return name ? EMO_LABELS[name] : undefined;
  });
}
