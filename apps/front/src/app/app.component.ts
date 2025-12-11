import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  effect,
  inject,
  OnInit,
  Signal,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterModule } from '@angular/router';
import { FaIconLibrary } from '@fortawesome/angular-fontawesome';
import { faCircleArrowDown } from '@fortawesome/free-solid-svg-icons/faCircleArrowDown';
import { faMinus } from '@fortawesome/free-solid-svg-icons/faMinus';
import { faPlay } from '@fortawesome/free-solid-svg-icons/faPlay';
import { faPlus } from '@fortawesome/free-solid-svg-icons/faPlus';
import { NgxUiLoaderModule, NgxUiLoaderService } from 'ngx-ui-loader';
import { distinctUntilChanged, map } from 'rxjs';
import { FooterComponent } from './components/footer/footer.component';
import { HeaderComponent } from './components/header/header.component';
import { ThemeType } from './models/theme';
import { HeaderService } from './services/header.service';

@Component({
  standalone: true,
  imports: [RouterModule, FooterComponent, HeaderComponent, NgxUiLoaderModule],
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

  headerType: Signal<ThemeType> = this.headerService.headerType;
  scrollEffect: Signal<boolean> = this.headerService.hasScrollEffect;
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
  }
}
