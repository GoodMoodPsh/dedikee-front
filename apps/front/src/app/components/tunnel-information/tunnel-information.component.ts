import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tunnel-information',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tunnel-information.component.html',
  styleUrl: './tunnel-information.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TunnelInformationComponent {}
