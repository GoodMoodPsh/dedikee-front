import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  Signal,
  signal,
} from '@angular/core';
import { BLACK_COLOR } from '../../constants/colors';
import { ArrowRightSvgComponent } from '../svg/arrow-right-svg.component';

@Component({
  selector: 'app-text-with-arrow',
  standalone: true,
  imports: [CommonModule, ArrowRightSvgComponent],
  templateUrl: './text-with-arrow.component.html',
  styleUrl: './text-with-arrow.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TextWithArrowComponent {
  colorBlack: Signal<string> = signal(BLACK_COLOR);
}
