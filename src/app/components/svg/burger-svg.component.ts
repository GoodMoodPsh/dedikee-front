import {
  ChangeDetectionStrategy,
  Component,
  input,
  InputSignal,
} from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-burger-svg',
  standalone: true,
  imports: [CommonModule],
  template: `
    <svg
      width="24"
      height="22"
      viewBox="0 0 24 22"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="24" height="2" rx="1" [attr.fill]="color()" />
      <rect y="10" width="24" height="2" rx="1" [attr.fill]="color()" />
      <rect y="20" width="24" height="2" rx="1" [attr.fill]="color()" />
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
export class BurgerSvgComponent {
  color: InputSignal<string> = input('white');
}
