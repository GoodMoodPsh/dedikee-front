import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  signal,
  Signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { imageNameToWebpPath } from '../../functions/image';
import { NewsletterInputComponent } from '../newsletter-input/newsletter-input.component';
import { SocialsComponent } from '../socials/socials.component';
import { SwiperComponent } from '../swiper/swiper.component';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [
    CommonModule,
    SwiperComponent,
    SocialsComponent,
    NewsletterInputComponent,
    RouterLink,
  ],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FooterComponent {
  slides: Signal<string[]> = signal(
    ['footer-stage-1', 'footer-stage-2', 'footer-stage-3', 'stage'].map(
      imageNameToWebpPath
    )
  );
}
