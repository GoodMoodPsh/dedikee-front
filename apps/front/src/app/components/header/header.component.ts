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

const SCROLL_HEIGHT_THRESHOLD = 200;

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
  headerStyle: WritableSignal<Record<string, string>> = signal({});

  private readonly colorBlack: Signal<string> = signal(BLACK_COLOR);
  private readonly colorWhite: Signal<string> = signal(WHITE_COLOR);

  svgColor: Signal<string> = computed(() => {
    return this.type() === 'dark' ? this.colorWhite() : this.colorBlack();
  });
  menuLinks: Signal<MenuLink[]> = signal([
    { label: 'Acceuil', path: '/', exact: true },
    { label: 'Ma dédicace', path: 'ma-dedikee' },
    { label: 'Mon panier', path: 'mon-panier' },
  ]);
  isBasketFilled: Signal<boolean> = this.basketService.isBasketFilled;

  constructor() {
    effect(() => {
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
    const style: Record<string, string> = {
      background: `rgb(from ${headerColor} r g b / ${opacity.toFixed(1)})`,
    };

    if (!scrollY) {
      style['boxShadow'] = 'none';
    }
    this.headerStyle.set(style);
  }
}
