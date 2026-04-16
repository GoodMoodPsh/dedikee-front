import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DOCUMENT,
  effect,
  inject,
  OnInit,
  Signal,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterModule } from '@angular/router';
import { FaIconLibrary } from '@fortawesome/angular-fontawesome';
import {
  faCircleArrowDown,
  faMinus,
  faPause,
  faPlay,
  faPlus,
} from '@fortawesome/free-solid-svg-icons';
import { NgxUiLoaderModule, NgxUiLoaderService } from 'ngx-ui-loader';
import { distinctUntilChanged, filter, map, startWith } from 'rxjs';
import { FooterComponent } from './components/footer/footer.component';
import { HeaderComponent } from './components/header/header.component';
import { ThemeType } from './models/theme';
import { HeaderService } from './services/header.service';
import { NgxSonnerToaster } from "ngx-sonner";

@Component({
  standalone: true,
  imports: [RouterModule, FooterComponent, HeaderComponent, NgxUiLoaderModule, NgxSonnerToaster],
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent implements OnInit {
  private readonly faIconLibrary = inject(FaIconLibrary);
  private readonly headerService: HeaderService = inject(HeaderService);
  private readonly ngxUiLoaderService = inject(NgxUiLoaderService);
  private readonly document = inject(DOCUMENT);
  private readonly router = inject(Router);

    private readonly currentUrl = toSignal(
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      map((event) => event.urlAfterRedirects),
      startWith(this.router.url)
    ),
    { initialValue: this.router.url }
  );

headerType: Signal<ThemeType> = computed(() => {
  const url = this.currentUrl();

  if (
    url.startsWith('/profil') ||
    url.startsWith('/mon-profil') ||
    url.startsWith('/home1')
  ) {
    return 'transparent' as ThemeType;
  }

  return this.headerService.headerType();
});

scrollEffect: Signal<boolean> = computed(() => {
  const url = this.currentUrl();

   if (
    url.startsWith('/profil') ||
    url.startsWith('/mon-profil') ||
    url.startsWith('/home1')
  )  {
    return true;
  }

  return this.headerService.hasScrollEffect();
});

headerStyle = computed<Record<string, string> | null>(() => {
  const url = this.currentUrl();

  if (url.startsWith('/profil') || url.startsWith('/mon-profil')) {
    return null;
  }

  return null;
});
  isHeaderVisible: Signal<boolean> = this.headerService.isVisible;
  isLoaderVisible: Signal<boolean | undefined> = toSignal(
    this.ngxUiLoaderService.showForeground$.pipe(
      map(({ isShow }) => isShow),
      distinctUntilChanged()
    )
  );

  private isMenuOpen: Signal<boolean> = this.headerService.isMenuOpen;

  constructor() {
    effect(() => {
      const isOpen = this.isMenuOpen();
      const isLoaderVisible = this.isLoaderVisible();
      this.document.body.style.overflow =
        isOpen || isLoaderVisible ? 'hidden' : 'auto';
    });
  }

  ngOnInit(): void {
    this.faIconLibrary.addIcons(faPlay);
    this.faIconLibrary.addIcons(faPlus);
    this.faIconLibrary.addIcons(faMinus);
    this.faIconLibrary.addIcons(faCircleArrowDown);
    this.faIconLibrary.addIcons(faPause);
  }
}
