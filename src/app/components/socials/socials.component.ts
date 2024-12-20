import { CommonModule } from '@angular/common';
import { Component, input, InputSignal } from '@angular/core';
import { FacebookSvgComponent } from '../svg/facebook-svg.component';
import { InstagramSvgComponent } from '../svg/instagram-svg.component';
import { XSvgComponent } from '../svg/x-svg.component';
import { YoutubeSvgComponent } from '../svg/youtube-svg.component';

@Component({
  selector: 'app-socials',
  standalone: true,
  imports: [
    CommonModule,
    XSvgComponent,
    YoutubeSvgComponent,
    InstagramSvgComponent,
    FacebookSvgComponent,
  ],
  templateUrl: './socials.component.html',
})
export class SocialsComponent {
  color: InputSignal<string> = input('white');
}
