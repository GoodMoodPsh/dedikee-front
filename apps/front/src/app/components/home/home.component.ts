import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  inject,
  OnDestroy,
  OnInit,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { HeaderService } from '../../services/header.service';
import { PhoneSliderComponent } from '../phone-slider/phone-slider.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FaIconComponent, RouterLink, PhoneSliderComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent implements OnInit, OnDestroy {
  private headerService: HeaderService = inject(HeaderService);

  ngOnInit(): void {
    this.headerService.setHeaderType('dark');
    this.headerService.setScrollEffect(true);
  }

  ngOnDestroy(): void {
    this.headerService.setHeaderType('light');
    this.headerService.setScrollEffect(false);
  }
}
