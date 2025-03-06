import { Directive, input, InputSignal } from '@angular/core';
import { FormControl } from '@angular/forms';
import { Label } from './label';

@Directive()
export class Form extends Label {
  control: InputSignal<FormControl> = input(new FormControl());
  placeholder: InputSignal<string | undefined> = input();
}
