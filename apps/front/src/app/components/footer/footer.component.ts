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
  readonly footerImage1 = '/images/jpg/footer.png';
readonly footerImage2 = '/images/jpg/footer1.png';
readonly footerImage3 = '/images/jpg/footer2.png';
readonly footerImage4 = '/images/jpg/footer3.png';
  slides: Signal<string[]> = signal([
    this.footerImage1,
    this.footerImage2,
    this.footerImage3,
    this.footerImage4,
  ]);

  currentYear: number = new Date().getFullYear();
}
