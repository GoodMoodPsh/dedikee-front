import {
  ChangeDetectionStrategy,
  Component,
  inject,
  OnInit,
  Signal,
} from '@angular/core';
import { RouterModule } from '@angular/router';
import { FaIconLibrary } from '@fortawesome/angular-fontawesome';
import { faPlay } from '@fortawesome/free-solid-svg-icons/faPlay';
import { NgxUiLoaderModule } from 'ngx-ui-loader';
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

  headerType: Signal<ThemeType> = this.headerService.headerType;
  scrollEffect: Signal<boolean> = this.headerService.hasScrollEffect;
  isHeaderVisible: Signal<boolean> = this.headerService.isVisible;

  ngOnInit(): void {
    this.faIconLibrary.addIcons(faPlay);
  }
}
