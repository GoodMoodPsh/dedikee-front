import { CommonModule, NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MessageCardWithAbsoluteImgComponent } from '../message-card-with-absolute-img/message-card-with-absolute-img.component';
import { TextWithArrowComponent } from '../text-with-arrow/text-with-arrow.component';
import { WarningCardComponent } from '../warning-card/warning-card.component';

@Component({
  selector: 'app-ethical-charter',
  standalone: true,
  imports: [
    CommonModule,
    WarningCardComponent,
    MessageCardWithAbsoluteImgComponent,
    TextWithArrowComponent,
    NgOptimizedImage,
  ],
  templateUrl: './ethical-charter.component.html',
  styleUrl: './ethical-charter.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EthicalCharterComponent {}
