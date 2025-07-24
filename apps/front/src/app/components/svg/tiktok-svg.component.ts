import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  input,
  InputSignal,
} from '@angular/core';

@Component({
  selector: 'app-tiktok-svg',
  standalone: true,
  imports: [CommonModule],
  template: `
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="40"
      height="41"
      viewBox="0 0 40 41"
      [attr.fill]="color()"
    >
      <path
        d="M35.0624 17.7109C32.1369 17.7759 29.4065 16.8658 27.0661 15.1755V26.8124C27.0661 34.9388 18.2246 40.0097 11.2034 35.979C4.1822 31.8833 4.1822 21.7416 11.2034 17.6459C13.2187 16.4757 15.6241 16.0206 17.9645 16.3457V22.1967C14.3889 21.0265 10.9433 24.212 11.7235 27.8526C12.5686 31.4932 16.9894 32.9235 19.7848 30.388C20.76 29.4779 21.3451 28.1777 21.3451 26.8124V4.05859H27.0661C27.0661 4.57868 27.0661 5.03376 27.1961 5.55385C27.5862 7.69921 28.8214 9.58453 30.7067 10.7547C31.9419 11.5999 33.5022 12.0549 35.0624 12.0549V17.7109Z"
      />
    </svg>
  `,
  styles: ``,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TiktokSvgComponent {
  color: InputSignal<string> = input('white');
}
