import {
  ChangeDetectionStrategy,
  Component,
  input,
  InputSignal,
} from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { NgOptionComponent, NgSelectComponent } from '@ng-select/ng-select';
import { Form } from '../../classes/form';
import { LabelValue } from '../../models/label-value';
import { EmoLabelComponent } from '../emo-label/emo-label.component';
import { FormLabelComponent } from '../form-label/form-label.component';
import { ChevronSvgComponent } from "../svg/chevron-svg.component";

@Component({
  selector: 'app-dropdown',
  standalone: true,
  imports: [
    EmoLabelComponent,
    NgOptionComponent,
    NgSelectComponent,
    FormLabelComponent,
    ReactiveFormsModule,
    ChevronSvgComponent
],
  templateUrl: './dropdown.component.html',
  styleUrl: './dropdown.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DropdownComponent extends Form {
  options: InputSignal<LabelValue[]> = input.required();
}
