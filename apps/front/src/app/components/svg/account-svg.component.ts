import { ChangeDetectionStrategy, Component, input, InputSignal } from '@angular/core';

@Component({
  selector: 'app-account-svg',
  standalone: true,
  template: `
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width="50"
      height="38"
      fill="none"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <!-- tête (outline) -->
      <circle cx="12" cy="8" r="4" fill="none" />
      <!-- épaules (outline) -->
      <path d="M4 20c0-4 4-6 8-6s8 2 8 6" fill="none" />
    </svg>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AccountSvgComponent {
    color: InputSignal<string> = input('#000000');

}
