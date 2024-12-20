import {
  ChangeDetectionStrategy,
  Component,
  input,
  InputSignal,
} from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-youtube-svg',
  standalone: true,
  imports: [CommonModule],
  template: `
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="41"
      height="40"
      viewBox="0 0 41 40"
      fill="none"
    >
      <path
        d="M36.1757 12.0398C35.8111 10.5815 34.6566 9.427 33.259 9.06242C30.6462 8.33325 20.3163 8.33325 20.3163 8.33325C20.3163 8.33325 9.92567 8.33325 7.31283 9.06242C5.91526 9.427 4.76074 10.5815 4.39616 12.0398C3.66699 14.5919 3.66699 20.0607 3.66699 20.0607C3.66699 20.0607 3.66699 25.4687 4.39616 28.0815C4.76074 29.5398 5.91526 30.6336 7.31283 30.9982C9.92567 31.6666 20.3163 31.6666 20.3163 31.6666C20.3163 31.6666 30.6462 31.6666 33.259 30.9982C34.6566 30.6336 35.8111 29.5398 36.1757 28.0815C36.9049 25.4687 36.9049 20.0607 36.9049 20.0607C36.9049 20.0607 36.9049 14.5919 36.1757 12.0398ZM16.9135 24.9826V15.1388L25.542 20.0607L16.9135 24.9826Z"
        [attr.fill]="color()"
      />
    </svg>
  `,
  styles: ``,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class YoutubeSvgComponent {
  color: InputSignal<string> = input('white');
}
