import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-warning-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './warning-card.component.html',
  styleUrl: './warning-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WarningCardComponent {}
