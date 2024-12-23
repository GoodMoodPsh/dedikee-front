import { Injectable, Signal, signal, WritableSignal } from '@angular/core';
import { ThemeType } from '../models/theme';

@Injectable({
  providedIn: 'root',
})
export class HeaderService {
  private type: WritableSignal<ThemeType> = signal('light');
  private scrollEffect: WritableSignal<boolean> = signal(false);

  headerType: Signal<ThemeType> = this.type.asReadonly();
  hasScrollEffect: Signal<boolean> = this.scrollEffect.asReadonly();

  setHeaderType(headerType: ThemeType): void {
    this.type.set(headerType);
  }

  setScrollEffect(scrollEffect: boolean): void {
    this.scrollEffect.set(scrollEffect);
  }
}
