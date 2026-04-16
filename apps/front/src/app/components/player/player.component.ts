import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  DOCUMENT,
  ElementRef,
  inject,
  input,
  OnInit,
  output,
  signal,
  Signal,
  viewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { distinctUntilChanged, fromEvent, map, merge, startWith } from 'rxjs';
import { BLACK_COLOR } from '../../constants/colors';
import { FullScreenCollapseSvgComponent } from '../svg/full-screen-collapse-svg.component';
import { FullScreenExpandSvgComponent } from '../svg/full-screen-expand-svg.component';
import { SoundOffSvgComponent } from '../svg/sound-off-svg.component';
import { SoundOnSvgComponent } from '../svg/sound-on-svg.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-player',
  imports: [
    FaIconComponent,
    FullScreenExpandSvgComponent,
    FullScreenCollapseSvgComponent,
    SoundOffSvgComponent,
    SoundOnSvgComponent,
    CommonModule
  ],
  templateUrl: './player.component.html',
  styleUrl: './player.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PlayerComponent implements OnInit {
  private video: Signal<ElementRef<HTMLVideoElement>> =
    viewChild.required('video');

  src = input.required<string>();
  loadingFailed = output();

  private readonly destroyRef = inject(DestroyRef);
  private readonly document = inject(DOCUMENT);

  isPaused = signal(false);
  duration = signal(0);
  currentTime = signal(0);
  isFullScreen = signal(false);
  isMuted = signal(false);
  canShowCentralButton = signal(true);

  videoNativeElement: Signal<HTMLVideoElement> = computed(
    () => this.video().nativeElement
  );
  durationStr = computed(() => secondsToHumanReadableDuration(this.duration()));
  currentTimeStr = computed(() =>
    secondsToHumanReadableDuration(this.currentTime())
  );
  progressPercent = computed(() => {
    const duration = this.duration();
    const currentTime = this.currentTime();

    return duration ? (currentTime / duration) * 100 : 0;
  });
  colorBlack = signal(BLACK_COLOR);


  ngOnInit() {
    merge(
      fromEvent(this.videoNativeElement(), 'pause'),
      fromEvent(this.videoNativeElement(), 'play')
    )
      .pipe(
        map(() => this.videoNativeElement().paused),
        startWith(this.videoNativeElement().paused),
        distinctUntilChanged(),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe((paused) => {
        this.isPaused.set(paused);
      });

    fromEvent(this.videoNativeElement(), 'loadedmetadata')
      .pipe(
        map(() => this.videoNativeElement().duration),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe((duration) => {
        this.duration.set(duration);
      });

    fromEvent(this.videoNativeElement(), 'timeupdate')
      .pipe(
        map(() => this.videoNativeElement().currentTime),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe((currentTime) => {
        this.currentTime.set(currentTime);
      });

    fromEvent(this.document, 'fullscreenchange')
      .pipe(
        map(() => !!this.document.fullscreenElement),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe((isFullScreen) => {
        this.isFullScreen.set(isFullScreen);
      });

    fromEvent(this.videoNativeElement(), 'volumechange')
      .pipe(
        map(() => this.videoNativeElement().muted),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe((isMuted) => {
        this.isMuted.set(isMuted);
      });
  }

  playOrPause() {
    this.canShowCentralButton.set(false);
    if (this.isPaused()) {
      this.videoNativeElement().play();
    } else {
      this.videoNativeElement().pause();
    }
  }

  toggleFullScreen() {
    if (this.isFullScreen()) {
      this.document.exitFullscreen();
    } else {
      this.videoNativeElement().parentElement?.requestFullscreen();
    }
  }

  toggleVolume() {
    this.videoNativeElement().muted = !this.videoNativeElement().muted;
  }

  onError() {
    this.loadingFailed.emit();
  }

  onProgressChange(event: Event) {
    const { value } = event.target as HTMLInputElement;
    const time = (+value / 100) * this.duration();
    this.videoNativeElement().currentTime = time;
  }
}

function secondsToHumanReadableDuration(duration: number): string {
  if (!duration) return '0:00';
  const m = Math.floor(duration / 60);
  const s = Math.floor(duration % 60)
    .toString()
    .padStart(2, '0');
  return `${m}:${s}`;
}
