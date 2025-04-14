import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-payment-confirmed',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './payment-confirmed.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PaymentConfirmedComponent {}
