import {
  ChangeDetectionStrategy,
  Component,
  signal,
  Signal,
} from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { imageNameToWebpPath } from '../../functions/image';
import { SwiperComponent } from '../swiper/swiper.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FaIconComponent, SwiperComponent, NgOptimizedImage],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent {
  slides: Signal<string[]> = signal(
    ['dedikee-phone-01', 'dedikee-phone-02', 'dedikee-phone-03'].map(
      imageNameToWebpPath,
    ),
  );
}
