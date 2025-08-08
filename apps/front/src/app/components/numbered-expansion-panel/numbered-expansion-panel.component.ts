import { CommonModule } from '@angular/common';
import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  effect,
  input,
  signal,
} from '@angular/core';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { NgbCollapse } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-numbered-expansion-panel',
  standalone: true,
  imports: [CommonModule, NgbCollapse, FaIconComponent],
  templateUrl: './numbered-expansion-panel.component.html',
  styleUrl: './numbered-expansion-panel.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NumberedExpansionPanelComponent {
  numberToDisplay = input<unknown, string>('00', {
    transform: (v) => `${v}`.padStart(2, '0'),
  });
  title = input.required<string>();
  isExpanded = input(false, { transform: booleanAttribute });

  isCollapsed = signal(true);

  constructor() {
    effect(
      () => {
        this.isCollapsed.set(!this.isExpanded());
      },
      { allowSignalWrites: true }
    );
  }
}
