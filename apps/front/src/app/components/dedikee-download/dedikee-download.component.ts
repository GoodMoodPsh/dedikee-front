import { NgTemplateOutlet } from '@angular/common';
import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  computed,
  DOCUMENT,
  inject,
  input,
  OnDestroy,
  OnInit,
  signal,
  Signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { WHITE_COLOR } from '../../constants/colors';
import { EMO_LABEL_BY_RECIPIENT } from '../../constants/emo-labels';
import { FinalizedDedication } from '../../models/api';
import { EmoLabelType } from '../../models/emo-label';
import { HeaderService } from '../../services/header.service';
import { EmoLabelComponent } from '../emo-label/emo-label.component';
import { PlayerComponent } from '../player/player.component';
import { ArrowRightSvgComponent } from '../svg/arrow-right-svg.component';

@Component({
  selector: 'app-dedikee-download',
  imports: [
    PlayerComponent,
    NgTemplateOutlet,
    RouterLink,
    ArrowRightSvgComponent,
    EmoLabelComponent,
    FaIconComponent,
  ],
  templateUrl: './dedikee-download.component.html',
  styleUrl: './dedikee-download.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DedikeeDownloadComponent
  implements OnInit, AfterViewInit, OnDestroy
{
  private readonly headerService = inject(HeaderService);
  private readonly document = inject(DOCUMENT);

  dedication = input.required<FinalizedDedication>();
  isVideoValid = signal(true);

  recipientEmoLabel: Signal<EmoLabelType> = computed(
    () => EMO_LABEL_BY_RECIPIENT[this.dedication().recipient]
  );
  colorWhite = signal(WHITE_COLOR);

  ngOnInit(): void {
    this.headerService.setScrollEffect(true);
    this.headerService.setHeaderType('dark');
  }

  ngAfterViewInit() {
    setTimeout(() => {
      this.document.documentElement.classList.add('smooth-scroll');
    });
  }

  ngOnDestroy(): void {
    this.headerService.setScrollEffect(false);
    this.headerService.setHeaderType('light');
    this.document.documentElement.classList.remove('smooth-scroll');
  }

  onLoadingFailed() {
    this.isVideoValid.set(false);
  }
}
