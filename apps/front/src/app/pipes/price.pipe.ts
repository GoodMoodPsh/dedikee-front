import { CurrencyPipe } from '@angular/common';
import { inject, Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'appPrice',
  standalone: true,
})
export class PricePipe implements PipeTransform {
  private currencyPipe = inject(CurrencyPipe);

  transform(value: number): string | null {
    return this.currencyPipe.transform(value, 'EUR', 'symbol', '.2-2', 'fr');
  }
}
