import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-message-card-with-absolute-img',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './message-card-with-absolute-img.component.html',
  styleUrl: './message-card-with-absolute-img.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MessageCardWithAbsoluteImgComponent {
  cardClass = input('');
}
