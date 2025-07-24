import { CommonModule, NgOptimizedImage } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  signal,
  Signal,
} from '@angular/core';
import { imageNameToWebpPath } from '../../functions/image';
import { SwiperComponent } from '../swiper/swiper.component';

@Component({
  selector: 'app-phone-slider',
  standalone: true,
  imports: [CommonModule, SwiperComponent, NgOptimizedImage],
  templateUrl: './phone-slider.component.html',
  styleUrl: './phone-slider.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PhoneSliderComponent {
  slides: Signal<string[]> = signal(
    ['dedikee-phone-01', 'dedikee-phone-02', 'dedikee-phone-03'].map(
      imageNameToWebpPath
    )
  );
}
