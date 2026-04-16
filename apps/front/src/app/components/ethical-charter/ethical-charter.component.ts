import { CommonModule, NgOptimizedImage } from '@angular/common';
import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  inject,
  OnDestroy,
  Signal,
  signal,
  DOCUMENT,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { SwiperOptions } from 'swiper/types';
import { BLACK_COLOR } from '../../constants/colors';
import { DedikeeTypesExampleComponent } from '../dedikee-types-example/dedikee-types-example.component';
import { MessageCardWithAbsoluteImgComponent } from '../message-card-with-absolute-img/message-card-with-absolute-img.component';
import { PhoneSliderComponent } from '../phone-slider/phone-slider.component';
import { SocialsComponent } from '../socials/socials.component';
import { ArrowRightSvgComponent } from '../svg/arrow-right-svg.component';
import { SwiperComponent } from '../swiper/swiper.component';
import { TextWithArrowComponent } from '../text-with-arrow/text-with-arrow.component';
import { WarningCardComponent } from '../warning-card/warning-card.component';

interface Slide {
  url?: string;
  alt?: string;
  isCard?: boolean;
}

interface ImageLink {
  href: string;
  src: string;
}

@Component({
  selector: 'app-ethical-charter',
  standalone: true,
  imports: [
    CommonModule,
    WarningCardComponent,
    MessageCardWithAbsoluteImgComponent,
    TextWithArrowComponent,
    NgOptimizedImage,
    SwiperComponent,
    RouterLink,
    ArrowRightSvgComponent,
    PhoneSliderComponent,
    DedikeeTypesExampleComponent,
    SocialsComponent,
  ],
  templateUrl: './ethical-charter.component.html',
  styleUrl: './ethical-charter.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EthicalCharterComponent implements AfterViewInit, OnDestroy {
  private readonly document = inject(DOCUMENT);

  limitedRightsAssignmentSlides: Signal<Slide[]> = signal([
    { url: '/images/jpg/charte4.jpg', alt: 'Check petite fan' },
    { isCard: true },
    { url: '/images/jpg/charte5.jpg', alt: 'Autographe' },
  ]);
  limitedRightsAssignmentsSwiperOptions: Signal<SwiperOptions> = signal({
    centeredSlides: true,
    autoplay: false,
    initialSlide: 1,
  });
  colorBlack = signal(BLACK_COLOR);
  musicLinks: Signal<ImageLink[]> = signal([
    {
      href: 'https://open.spotify.com/intl-fr/artist/7gU9VyFRN3JWPJ5oHOil60',
      src: '/images/svg/spotify.svg',
      alt: 'Spotify',
    },
    {
      href: 'https://music.amazon.com/artists/B071LPZXKY/tayc',
      src: '/images/svg/amazon-music.svg',
      alt: 'Amazon music',
    },
    {
      href: 'https://music.apple.com/fr/artist/tayc/1240753121',
      src: '/images/svg/apple-music.svg',
      alt: 'Apple music',
    },
    {
      href: 'https://www.deezer.com/fr/artist/12526056',
      src: '/images/svg/deezer.svg',
      alt: 'Deezer',
    },
    {
      href: 'https://music.youtube.com/channel/UCjItmeylMPcafIMD7DEhwoQ',
      src: '/images/svg/youtube-music.svg',
      alt: 'Youtube music',
    },
    {
      href: 'https://www.youtube.com/channel/UCsIri75NOR8eQs8DhmAmyUw',
      src: '/images/svg/youtube.svg',
      alt: 'Youtube',
    },
  ]);

  ngAfterViewInit() {
    setTimeout(() => {
      this.document.documentElement.classList.add('smooth-scroll');
    });
  }

  ngOnDestroy() {
    this.document.documentElement.classList.remove('smooth-scroll');
  }
  goBack(): void {
  window.history.back();
}
}
