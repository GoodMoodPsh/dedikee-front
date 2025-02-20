import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  input,
  InputSignal,
} from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faCalendar } from '@fortawesome/free-regular-svg-icons';
import {
  FlatpickrDirective,
  provideFlatpickrDefaults,
} from 'angularx-flatpickr';
import { FlatPickrOutputOptions } from 'angularx-flatpickr/lib/flatpickr.directive';
import { French } from 'flatpickr/dist/l10n/fr';
import { Label } from '../../classes/label';
import { FormLabelComponent } from '../form-label/form-label.component';

@Component({
  selector: 'app-date-picker',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FlatpickrDirective,
    FaIconComponent,
    FormLabelComponent,
  ],
  providers: [
    provideFlatpickrDefaults({
      locale: French,
      dateFormat: 'd / m / Y',
      parseDate: (str: string) => new Date(str),
      disableMobile: true,
    }),
  ],
  templateUrl: './date-picker.component.html',
  styleUrl: './date-picker.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DatePickerComponent extends Label {
  control: InputSignal<FormControl> = input(new FormControl());

  faCalendar = faCalendar;

  onChange(e: FlatPickrOutputOptions) {
    // Use timeout to override form being set by view
    setTimeout(() => {
      this.control().setValue(e.selectedDates[0].toISOString());
    });
  }
}
