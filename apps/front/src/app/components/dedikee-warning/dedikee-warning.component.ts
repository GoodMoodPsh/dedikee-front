import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dedikee-warning',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dedikee-warning.component.html',
  styleUrl: './dedikee-warning.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DedikeeWarningComponent {}
