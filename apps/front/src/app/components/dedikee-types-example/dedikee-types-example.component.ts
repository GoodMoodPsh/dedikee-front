import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  signal,
  Signal,
} from '@angular/core';
import { EmoLabelType } from '../../models/emo-label';
import { EmoLabelComponent } from '../emo-label/emo-label.component';

@Component({
  selector: 'app-dedikee-types-example',
  standalone: true,
  imports: [CommonModule, EmoLabelComponent],
  templateUrl: './dedikee-types-example.component.html',
  styleUrl: './dedikee-types-example.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DedikeeTypesExampleComponent {
  tags: Signal<EmoLabelType[]> = signal([
    'birthday',
    'goodNews',
    'dedikee',
    'advice',
    'encouragement',
  ]);
}
