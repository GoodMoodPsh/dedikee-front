import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  input,
  InputSignal,
} from '@angular/core';

@Component({
  selector: 'app-attach-mail-svg',
  standalone: true,
  imports: [CommonModule],
  template: `
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
    >
      <mask
        id="mask0_1512_15717"
        style="mask-type:alpha"
        maskUnits="userSpaceOnUse"
        x="0"
        y="0"
        width="24"
        height="24"
      >
        <rect width="24" height="24" fill="#D9D9D9" />
      </mask>
      <g mask="url(#mask0_1512_15717)">
        <path
          d="M10.9336 12.5577L2.93359 7.44225V17.6923C2.93359 17.7821 2.96243 17.8558 3.02009 17.9135C3.07776 17.9712 3.15151 18 3.24134 18H13.2988V19.5H3.24134C2.73618 19.5 2.30859 19.325 1.95859 18.975C1.60859 18.625 1.43359 18.1974 1.43359 17.6923V6.30775C1.43359 5.80258 1.60859 5.375 1.95859 5.025C2.30859 4.675 2.73618 4.5 3.24134 4.5H18.6258C19.131 4.5 19.5586 4.675 19.9086 5.025C20.2586 5.375 20.4336 5.80258 20.4336 6.30775V11.1923H18.9336V7.44225L10.9336 12.5577ZM10.9336 11L18.7796 6H3.08734L10.9336 11ZM2.93359 7.44225V6V18V7.44225Z"
          [attr.fill]="color()"
        />
        <path
          d="M15.375 17.573L15 19.073H19.9905L20.3655 17.573H15.375Z"
          [attr.fill]="color()"
        />
        <path
          d="M17.375 14L17 15.5H22.9905L23.3655 14H17.375Z"
          [attr.fill]="color()"
        />
      </g>
    </svg>
  `,
  styles: ``,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AttachMailSvgComponent {
  color: InputSignal<string> = input('#1C1B1F');
}
