import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  input,
  InputSignal,
  signal,
  WritableSignal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { EXPAND_COLLAPSE_ANIMATION } from '../../constants/animations';
import { ExpandButtonComponent } from '../expand-button/expand-button.component';

@Component({
  selector: 'app-dedikee-warning',
  standalone: true,
  imports: [CommonModule, ExpandButtonComponent, RouterLink],
  templateUrl: './dedikee-warning.component.html',
  styleUrl: './dedikee-warning.component.scss',
  animations: [EXPAND_COLLAPSE_ANIMATION],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DedikeeWarningComponent {
  isCollapsible: InputSignal<boolean> = input(false);
  isContentVisible: WritableSignal<boolean> = signal(false);
}
