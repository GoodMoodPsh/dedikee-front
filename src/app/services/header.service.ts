import { Injectable, Signal, signal, WritableSignal } from '@angular/core';
import { HeaderType } from '../models/header';

@Injectable({
  providedIn: 'root',
})
export class HeaderService {
  private type: WritableSignal<HeaderType> = signal('light');
  private scrollEffect: WritableSignal<boolean> = signal(false);

  headerType: Signal<HeaderType> = this.type.asReadonly();
  hasScrollEffect: Signal<boolean> = this.scrollEffect.asReadonly();

  setHeaderType(headerType: HeaderType): void {
    this.type.set(headerType);
  }

  setScrollEffect(scrollEffect: boolean): void {
    this.scrollEffect.set(scrollEffect);
  }
}
