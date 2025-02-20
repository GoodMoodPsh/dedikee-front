import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Label } from '../../classes/label';

@Component({
  selector: 'app-form-label',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './form-label.component.html',
  styleUrl: './form-label.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FormLabelComponent extends Label {}
