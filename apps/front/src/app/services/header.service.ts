import { Injectable, Signal, signal, WritableSignal } from '@angular/core';
import { ThemeType } from '../models/theme';

@Injectable({
  providedIn: 'root',
})
export class HeaderService {
  private type: WritableSignal<ThemeType> = signal('light');
  private scrollEffect: WritableSignal<boolean> = signal(false);
  private writableIsVisible: WritableSignal<boolean> = signal(true);
  private writableIsMenuOpen: WritableSignal<boolean> = signal(false);

  headerType: Signal<ThemeType> = this.type.asReadonly();
  hasScrollEffect: Signal<boolean> = this.scrollEffect.asReadonly();
  isVisible: Signal<boolean> = this.writableIsVisible.asReadonly();
  isMenuOpen: Signal<boolean> = this.writableIsMenuOpen.asReadonly();

  setHeaderType(headerType: ThemeType): void {
    this.type.set(headerType);
  }

  setScrollEffect(scrollEffect: boolean): void {
    this.scrollEffect.set(scrollEffect);
  }

  setIsVisible(isVisible: boolean): void {
    this.writableIsVisible.set(isVisible);
  }

  setIsMenuOpen(isMenuOpen: boolean): void {
    this.writableIsMenuOpen.set(isMenuOpen);
  }
}
