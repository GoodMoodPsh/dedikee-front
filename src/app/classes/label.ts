import { Directive, input, InputSignal } from '@angular/core';

@Directive()
export class Label {
  label: InputSignal<string | undefined> = input();
  subLabel: InputSignal<string | undefined> = input();
  noSubLabelTransform: InputSignal<boolean> = input(true);
}
