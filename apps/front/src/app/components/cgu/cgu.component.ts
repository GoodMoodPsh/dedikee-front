import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  signal,
  Signal,
} from '@angular/core';
import { GREY_COLOR } from '../../constants/colors';
import { NumberedExpansionPanelComponent } from '../numbered-expansion-panel/numbered-expansion-panel.component';
import { ChevronSvgComponent } from '../svg/chevron-svg.component';
import { TextWithArrowComponent } from '../text-with-arrow/text-with-arrow.component';

@Component({
  selector: 'app-cgu',
  standalone: true,
  imports: [
    CommonModule,
    ChevronSvgComponent,
    NumberedExpansionPanelComponent,
    TextWithArrowComponent,
  ],
  templateUrl: './cgu.component.html',
  styleUrl: './cgu.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CguComponent {
  colorGrey: Signal<string> = signal(GREY_COLOR);
}
