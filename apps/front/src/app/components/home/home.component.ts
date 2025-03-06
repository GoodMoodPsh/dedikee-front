import { CommonModule, NgOptimizedImage } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  inject,
  OnDestroy,
  OnInit,
  signal,
  Signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { SwiperComponent } from '../../components/swiper/swiper.component';
import { imageNameToWebpPath } from '../../functions/image';
import { HeaderService } from '../../services/header.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    FaIconComponent,
    SwiperComponent,
    NgOptimizedImage,
    RouterLink,
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent implements OnInit, OnDestroy {
  private headerService: HeaderService = inject(HeaderService);

  slides: Signal<string[]> = signal(
    ['dedikee-phone-01', 'dedikee-phone-02', 'dedikee-phone-03'].map(
      imageNameToWebpPath
    )
  );

  ngOnInit(): void {
    this.headerService.setHeaderType('dark');
    this.headerService.setScrollEffect(true);
  }

  ngOnDestroy(): void {
    this.headerService.setHeaderType('light');
    this.headerService.setScrollEffect(false);
  }
}
