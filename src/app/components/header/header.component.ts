import { animate, style, transition, trigger } from '@angular/animations';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  HostListener,
  Inject,
  input,
  InputSignal,
  Signal,
  signal,
  WritableSignal,
} from '@angular/core';
import { CommonModule, DOCUMENT, ViewportScroller } from '@angular/common';
import { ThemeType } from '../../models/theme';
import { NewsletterInputComponent } from '../newsletter-input/newsletter-input.component';
import { BasketSvgComponent } from '../svg/basket-svg.component';
import { BurgerSvgComponent } from '../svg/burger-svg.component';
import { CloseSvgComponent } from '../svg/close-svg.component';
import { LogoSvgComponent } from '../svg/logo-svg.component';
import { SocialsComponent } from '../socials/socials.component';

const SCROLL_HEIGHT_THRESHOLD = 200;

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    CommonModule,
    SocialsComponent,
    LogoSvgComponent,
    BurgerSvgComponent,
    CloseSvgComponent,
    BasketSvgComponent,
    NewsletterInputComponent,
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  animations: [
    trigger('slideInOut', [
      transition(':enter', [
        style({ left: '100%' }),
        animate('200ms', style({ left: '0' })),
      ]),
      transition(':leave', [animate('200ms', style({ left: '100%' }))]),
    ]),
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent {
  isMenuOpen: WritableSignal<boolean> = signal(false);
  type: InputSignal<ThemeType> = input('dark' as ThemeType);
  scrollEffect: InputSignal<boolean> = input(false);
  headerStyle: WritableSignal<Record<string, string>> = signal({});

  private readonly colorBlack: Signal<string>;
  private readonly colorWhite: Signal<string>;

  svgColor: Signal<string> = computed(() => {
    return this.type() === 'dark' ? this.colorWhite() : this.colorBlack();
  });

  constructor(
    @Inject(DOCUMENT) private document: Document,
    private viewportScroller: ViewportScroller,
  ) {
    this.colorBlack = signal(
      this.document.body
        .computedStyleMap()
        .get('--bs-black')
        ?.toString() as string,
    );
    this.colorWhite = signal(
      this.document.body
        .computedStyleMap()
        .get('--bs-white')
        ?.toString() as string,
    );

    effect(() => {
      const isOpen = this.isMenuOpen();
      this.document.body.style.overflow = isOpen ? 'hidden' : 'auto';
    });

    effect(
      () => {
        const scrollEffect = this.scrollEffect();
        const type = this.type();
        const headerColor =
          type === 'dark' ? this.colorBlack() : this.colorWhite();

        if (!scrollEffect) {
          this.headerStyle.set({
            background: headerColor,
          });
        } else {
          this.computeHeaderColor();
        }
      },
      { allowSignalWrites: true },
    );
  }

  toggleMenu(): void {
    const nextIsMenuOpen = !this.isMenuOpen();
    this.isMenuOpen.set(nextIsMenuOpen);
  }

  @HostListener('window:scroll')
  onWindowScroll() {
    if (!this.scrollEffect()) {
      return;
    }

    this.computeHeaderColor();
  }

  private computeHeaderColor(): void {
    const [, scrollY] = this.viewportScroller.getScrollPosition();
    const headerColor =
      this.type() === 'dark' ? this.colorBlack() : this.colorWhite();
    const opacity =
      scrollY >= SCROLL_HEIGHT_THRESHOLD
        ? 1
        : scrollY / SCROLL_HEIGHT_THRESHOLD;
    const style = {
      background: `rgb(from ${headerColor} r g b / ${opacity.toFixed(1)})`,
    };
    this.headerStyle.set(style);
  }
}
