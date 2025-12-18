import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-sound-off-svg',
  imports: [],
  template: `<svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="22"
    viewBox="0 0 24 22"
    [attr.fill]="color()"
  >
    <path
      fill-rule="evenodd"
      clip-rule="evenodd"
      d="M22.9082 0.184403C22.6386 -0.0630931 22.2034 -0.0612189 21.9363 0.188589L15.5207 6.18781V1.44L8.62735 6.66832H7.22314C6.71252 6.66832 6.32956 6.78991 5.94659 7.15467C5.56363 7.51944 5.43597 7.88421 5.43597 8.37056V12.9909C5.43597 13.4773 5.69128 13.8421 5.94659 14.2068C6.13862 14.3288 6.36274 14.4507 6.58677 14.542L0.199043 20.5151L0.183639 20.53C-0.0679199 20.7807 -0.0607921 21.173 0.203561 21.4156C0.473201 21.6631 0.908351 21.6612 1.1755 21.4114L8.23158 14.8132L8.28228 14.8193L15.5207 8.02674V7.99716L22.9128 1.08485L22.9282 1.06998C23.1797 0.819293 23.1726 0.427046 22.9082 0.184403ZM15.5207 19.8218L9.48306 15.1062L15.5207 9.44046V19.8218ZM15.5207 19.8218L15.6484 19.9215H15.5207V19.8218Z"
    />
  </svg>`,
  styles: ``,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SoundOffSvgComponent {
  color = input('white');
}
