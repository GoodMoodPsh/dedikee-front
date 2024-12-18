import { Component, signal, Signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { imageNameToWebpPath } from '../../functions/image';
import { SwiperComponent } from '../swiper/swiper.component';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, SwiperComponent],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  slides: Signal<string[]> = signal(
    ['footer-stage-1', 'footer-stage-2', 'footer-stage-3', 'stage'].map(
      imageNameToWebpPath,
    ),
  );
}
