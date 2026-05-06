import { animate, style, transition, trigger } from '@angular/animations';
import { CommonModule, ViewportScroller } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  effect,
  HostListener,
  inject,
  input,
  InputSignal,
  OnInit,
  Signal,
  signal,
  WritableSignal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  NavigationSkipped,
  NavigationStart,
  Router,
  RouterLink,
  RouterLinkActive,
} from '@angular/router';
import { filter } from 'rxjs';
import { BLACK_COLOR, WHITE_COLOR } from '../../constants/colors';
import { ThemeType } from '../../models/theme';
import { BasketService } from '../../services/basket.service';
import { HeaderService } from '../../services/header.service';
import { NewsletterInputComponent } from '../newsletter-input/newsletter-input.component';
import { SocialsComponent } from '../socials/socials.component';
import { BasketSvgComponent } from '../svg/basket-svg.component';
import { BurgerSvgComponent } from '../svg/burger-svg.component';
import { CloseSvgComponent } from '../svg/close-svg.component';
import { LogoSvgComponent } from '../svg/logo-svg.component';
import { AccountSvgComponent } from '../svg/account-svg.component';

const SCROLL_HEIGHT_THRESHOLD = 80;

interface MenuLink {
  label: string;
  path: string;
  exact?: boolean;
}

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
    RouterLink,
    RouterLinkActive,
    AccountSvgComponent,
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
export class HeaderComponent implements OnInit {
  private readonly basketService: BasketService = inject(BasketService);
  private readonly headerService = inject(HeaderService);
  private readonly viewportScroller = inject(ViewportScroller);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  isMenuOpen: Signal<boolean> = this.headerService.isMenuOpen;
  type: InputSignal<ThemeType> = input('dark' as ThemeType);
  scrollEffect: InputSignal<boolean> = input(false);
  customStyle: InputSignal<Record<string, string> | null> =
    input<Record<string, string> | null>(null);

  private readonly internalHeaderStyle: WritableSignal<Record<string, string>> =
    signal({});

    buttonTheme: Signal<'light' | 'dark'> = computed(() => {

  if (this.type() === 'transparent') {
    return this.isTransparentScrolled() ? 'dark' : 'light';
  }

  return this.type() === 'dark' ? 'light' : 'dark';
});

  resolvedHeaderStyle: Signal<Record<string, string>> = computed(() => {
    return this.customStyle() ?? this.internalHeaderStyle();
  });

  private readonly colorBlack: Signal<string> = signal(BLACK_COLOR);
  private readonly colorWhite: Signal<string> = signal(WHITE_COLOR);

  private readonly isScrolled: Signal<boolean> = computed(() => {
    const style = this.resolvedHeaderStyle();
    const background = style?.['background'] ?? '';
    return background.includes('255, 255, 255') || background === this.colorWhite();
  });

svgColor: Signal<string> = computed(() => {
  if (this.type() === 'transparent') {
    return this.colorWhite();
  }

  return this.type() === 'dark'
    ? this.colorWhite()
    : this.colorBlack();
});
accountLink(): string {
  const rawUser = localStorage.getItem('auth_user');
  const userId = localStorage.getItem('userId');
  const email = localStorage.getItem('email');

  return rawUser && userId && email ? '/profil' : '/register';
}
  menuLinks: Signal<MenuLink[]> = signal([
    { label: 'Acceuil', path: '/', exact: true },
    { label: 'Ma dédicace', path: 'ma-dedikee' },
    { label: 'Mon panier', path: 'mon-panier' },
  ]);

  isBasketFilled: Signal<boolean> = this.basketService.isBasketFilled;

  constructor() {
    effect(() => {
      const customStyle = this.customStyle();
      const scrollEffect = this.scrollEffect();
      const type = this.type();

      if (customStyle) {
        return;
      }

      if (!scrollEffect) {
        if (type === 'transparent') {
          this.internalHeaderStyle.set({
            background: 'transparent',
            boxShadow: 'none',
          });
          return;
        }

        const headerColor =
          type === 'dark' ? this.colorBlack() : this.colorWhite();

        this.internalHeaderStyle.set({
          background: headerColor,
        });
        return;
      }

      this.computeHeaderColor();
    });
  }

  ngOnInit(): void {
    this.router.events
      .pipe(
        filter(
          (event) =>
            event instanceof NavigationStart ||
            event instanceof NavigationSkipped
        ),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe(() => {
        this.headerService.setIsMenuOpen(false);
      });
  }

  toggleMenu(): void {
    const nextIsMenuOpen = !this.isMenuOpen();
    this.headerService.setIsMenuOpen(nextIsMenuOpen);
  }

  @HostListener('window:scroll')
  onWindowScroll() {
    if (!this.scrollEffect() || this.customStyle()) {
      return;
    }

    this.computeHeaderColor();
  }

  private computeHeaderColor(): void {
    const [, scrollY] = this.viewportScroller.getScrollPosition();

    if (this.type() === 'transparent') {
  if (scrollY <= 0) {
    this.internalHeaderStyle.set({
      background: 'transparent',
      boxShadow: 'none',
    });
    return;
  }

  const opacity =
    scrollY >= SCROLL_HEIGHT_THRESHOLD
      ? 1
      : scrollY / SCROLL_HEIGHT_THRESHOLD;

  this.internalHeaderStyle.set({
    background: `rgb(from rgb(23, 23, 23) r g b / ${opacity.toFixed(2)})`,
    boxShadow:
      scrollY > 0
        ? '0px 8px 16px 6px rgba(0, 0, 0, 0.04), 0px 4px 4px 0px rgba(0, 0, 0, 0.02)'
        : 'none',
  });
  return;
}

    const headerColor =
      this.type() === 'dark' ? this.colorBlack() : this.colorWhite();

    const opacity =
      scrollY >= SCROLL_HEIGHT_THRESHOLD
        ? 1
        : scrollY / SCROLL_HEIGHT_THRESHOLD;

    const style: Record<string, string> = {
      background: `rgb(from ${headerColor} r g b / ${opacity.toFixed(1)})`,
    };

    if (!scrollY) {
      style['boxShadow'] = 'none';
    }

    this.internalHeaderStyle.set(style);
  }

isTransparentScrolled: Signal<boolean> = computed(() => {
  if (this.type() !== 'transparent') return false;

  const style = this.resolvedHeaderStyle();
  const bg = style?.['background'] ?? '';

  return bg !== '' && bg !== 'transparent';
});

buttonOutlineTheme: Signal<'light' | 'dark'> = computed(() => {
  if (this.type() === 'dark') return 'light';
  if (this.type() === 'light') return 'dark';
  return 'light';
});
}