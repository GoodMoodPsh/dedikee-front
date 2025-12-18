import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-sound-on-svg',
  imports: [],
  template: `<svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
    [attr.fill]="color()"
  >
    <mask
      id="mask0_3764_44500"
      style="mask-type:alpha"
      maskUnits="userSpaceOnUse"
      x="-5"
      y="-5"
      width="34"
      height="34"
    >
      <rect x="-5" y="-5" width="34" height="34" fill="#D9D9D9" />
    </mask>
    <g mask="url(#mask0_3764_44500)">
      <path
        d="M14.9424 22.6169V21.1294C16.9038 20.4427 18.4838 19.2622 19.6826 17.5877C20.8813 15.9132 21.4807 14.0388 21.4807 11.9646C21.4807 9.89035 20.8813 8.01598 19.6826 6.34148C18.4838 4.66698 16.9038 3.48643 14.9424 2.79982V1.31232C17.2889 2.06433 19.2014 3.4143 20.6799 5.36221C22.1582 7.31013 22.8974 9.51092 22.8974 11.9646C22.8974 14.4183 22.1582 16.619 20.6799 18.567C19.2014 20.5149 17.2889 21.8648 14.9424 22.6169ZM1.10265 14.8333V9.16667H5.9519L11.0193 4.09925V19.9008L5.9519 14.8333H1.10265ZM14.9424 16.686V7.24319C15.7433 7.76264 16.3521 8.44653 16.7689 9.29488C17.1858 10.143 17.3943 11.0447 17.3943 12C17.3943 12.9499 17.1813 13.8385 16.7554 14.6658C16.3295 15.4932 15.7251 16.1665 14.9424 16.686Z"
      />
    </g>
  </svg> `,
  styles: ``,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SoundOnSvgComponent {
  color = input('white');
}
