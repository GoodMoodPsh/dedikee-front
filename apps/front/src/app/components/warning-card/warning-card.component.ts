import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-warning-card',
  standalone: true,
  imports: [],
  templateUrl: './warning-card.component.html',
  styleUrl: './warning-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WarningCardComponent {}
