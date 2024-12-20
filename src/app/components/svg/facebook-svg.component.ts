import {
  ChangeDetectionStrategy,
  Component,
  input,
  InputSignal,
} from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-facebook-svg',
  standalone: true,
  imports: [CommonModule],
  template: `
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="40"
      height="40"
      viewBox="0 0 40 40"
      fill="none"
    >
      <path
        d="M36.671 20.1041C36.671 10.8416 29.2085 3.33325 20.0043 3.33325C10.796 3.33534 3.3335 10.8416 3.3335 20.1062C3.3335 28.4749 9.42933 35.4124 17.396 36.6707V24.952H13.1668V20.1062H17.4002V16.4083C17.4002 12.2062 19.8897 9.88533 23.696 9.88533C25.521 9.88533 27.4272 10.2124 27.4272 10.2124V14.3374H25.3252C23.2564 14.3374 22.6106 15.6312 22.6106 16.9583V20.1041H27.2314L26.4939 24.9499H22.6085V36.6687C30.5752 35.4103 36.671 28.4728 36.671 20.1041Z"
        [attr.fill]="color()"
      />
    </svg>
  `,
  styles: ``,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FacebookSvgComponent {
  color: InputSignal<string> = input('white');
}
