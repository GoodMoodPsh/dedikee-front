import {
  animate,
  state,
  style,
  transition,
  trigger,
} from '@angular/animations';
import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  InputSignal,
  model,
  ModelSignal,
  Signal,
} from '@angular/core';
import { ChevronSvgComponent } from '../svg/chevron-svg.component';

@Component({
  selector: 'app-expand-button',
  standalone: true,
  imports: [CommonModule, ChevronSvgComponent],
  templateUrl: './expand-button.component.html',
  styleUrls: ['./expand-button.component.scss'],
  animations: [
    trigger('rotateArrow', [
      state('down', style({ transform: 'translate(-50%, -50%) rotate(0deg)' })),
      state('up', style({ transform: 'translate(-50%, -50%) rotate(180deg)' })),
      transition('up <=> down', animate('300ms ease-in-out')),
    ]),
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExpandButtonComponent {
  isContentVisible: ModelSignal<boolean> = model.required();
  color: InputSignal<string> = input('white');

  rotateArrowDirection: Signal<'up' | 'down'> = computed(() =>
    this.isContentVisible() ? 'up' : 'down'
  );

  toggleContent(): void {
    this.isContentVisible.update((value) => !value);
  }
}
