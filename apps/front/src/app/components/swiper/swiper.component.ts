import { CommonModule } from '@angular/common';
import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ContentChild,
  CUSTOM_ELEMENTS_SCHEMA,
  ElementRef,
  input,
  InputSignal,
  TemplateRef,
  ViewChild,
} from '@angular/core';
import { register } from 'swiper/element/bundle';
import { SwiperOptions } from 'swiper/types';

register();

@Component({
  selector: 'app-swiper',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './swiper.component.html',
  styleUrl: './swiper.component.scss',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SwiperComponent implements AfterViewInit {
  @ViewChild('swiperContainer') swiperContainer!: ElementRef;

  // eslint-disable-next-line  @typescript-eslint/no-explicit-any
  @ContentChild(TemplateRef) slideTemplate!: TemplateRef<any>;

  slides: InputSignal<unknown[]> = input.required();
  swiperOptions: InputSignal<SwiperOptions> = input({});

  ngAfterViewInit(): void {
    const swiperElement = this.swiperContainer.nativeElement;

    const swiperParams: SwiperOptions = {
      slidesPerView: 'auto',
      resizeObserver: true,
      centerInsufficientSlides: true,
      autoplay: {
        delay: 3000,
      },
      ...this.swiperOptions(),
    };

    Object.assign(swiperElement, swiperParams);

    swiperElement.initialize();
  }
}
