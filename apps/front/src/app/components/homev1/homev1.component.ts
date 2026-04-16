import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NewsletterSectionComponent } from '../newsletter-section/newsletter-section.component';


@Component({
  selector: 'app-homev1',
  imports: [NewsletterSectionComponent],
  templateUrl: './homev1.component.html',
  styleUrl: './homev1.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Homev1Component {
  readonly heroBackgroundUrl = '/images/jpg/homev1.jpg';
readonly phoneHeaderUrl = '/images/jpg/phoneheader.png';
}
