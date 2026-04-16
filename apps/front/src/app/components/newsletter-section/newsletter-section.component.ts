import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-newsletter-section',
  standalone: true,
  imports: [],
  templateUrl: './newsletter-section.component.html',
  styleUrl: './newsletter-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NewsletterSectionComponent {

  readonly phoneHeaderUrl = '/images/jpg/phoneheader.png';
  readonly phoneFooterUrl = '/images/jpg/phonefooter.png';

  readonly phones = [
    this.phoneHeaderUrl,
    this.phoneFooterUrl,
    this.phoneHeaderUrl
  ];

  readonly occasions = [
    '🎂 Anniversaire',
    '🥳 Bonne nouvelle',
    '✍️ Dedikee',
    '🙏 Conseil',
    '💪 Encouragement'
  ];

}