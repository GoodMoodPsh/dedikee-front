import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  input,
  InputSignal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { ArrowRightSvgComponent } from '../svg/arrow-right-svg.component';

@Component({
  selector: 'app-message-card',
  standalone: true,
  imports: [CommonModule, ArrowRightSvgComponent, RouterLink],
  templateUrl: './message-card.component.html',
  styleUrl: './message-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MessageCardComponent {
  title: InputSignal<string> = input.required();
  message: InputSignal<string> = input.required();
  btnLabel: InputSignal<string> = input.required();
  btnLink: InputSignal<string> = input.required();
}
