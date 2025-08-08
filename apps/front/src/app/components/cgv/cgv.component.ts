import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  Signal,
  signal,
} from '@angular/core';
import { GREY_COLOR } from '../../constants/colors';
import { NumberedExpansionPanelComponent } from '../numbered-expansion-panel/numbered-expansion-panel.component';
import { ArrowRightSvgComponent } from '../svg/arrow-right-svg.component';
import { ChevronSvgComponent } from '../svg/chevron-svg.component';
import { TextWithArrowComponent } from '../text-with-arrow/text-with-arrow.component';

@Component({
  selector: 'app-cgv',
  standalone: true,
  imports: [
    CommonModule,
    ChevronSvgComponent,
    NumberedExpansionPanelComponent,
    ArrowRightSvgComponent,
    TextWithArrowComponent,
  ],
  templateUrl: './cgv.component.html',
  styleUrl: './cgv.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CgvComponent {
  colorGrey: Signal<string> = signal(GREY_COLOR);
}
