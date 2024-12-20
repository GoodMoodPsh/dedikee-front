import {
  ChangeDetectionStrategy,
  Component,
  input,
  InputSignal,
} from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-close-svg',
  standalone: true,
  imports: [CommonModule],
  template: `
    <svg
      width="34"
      height="34"
      viewBox="0 0 34 34"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g id="Close">
        <path
          id="Union"
          fill-rule="evenodd"
          clip-rule="evenodd"
          d="M25.5146 9.92892C25.9051 9.5384 25.9051 8.90523 25.5146 8.51471C25.124 8.12419 24.4909 8.12419 24.1004 8.51471L17.0293 15.5858L9.95821 8.51474C9.56768 8.12421 8.93452 8.12421 8.54399 8.51474C8.15347 8.90526 8.15347 9.53843 8.54399 9.92895L15.6151 17L8.54401 24.0711C8.15348 24.4616 8.15348 25.0947 8.54401 25.4853C8.93453 25.8758 9.5677 25.8758 9.95822 25.4853L17.0293 18.4142L24.1003 25.4853C24.4909 25.8758 25.124 25.8758 25.5146 25.4853C25.9051 25.0948 25.9051 24.4616 25.5146 24.0711L18.4435 17L25.5146 9.92892Z"
          [attr.fill]="color()"
        />
      </g>
    </svg>
  `,
  styles: `
    svg {
      width: 100%;
      height: 100%;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CloseSvgComponent {
  color: InputSignal<string> = input('white');
}
