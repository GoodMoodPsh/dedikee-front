import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  inject,
  input,
  InputSignal,
  output,
} from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { OrderItem } from '../../models/api';
import { PricePipe } from '../../pipes/price.pipe';
import { BasketDedikeeContentComponent } from '../basket-dedikee-content/basket-dedikee-content.component';
import { CloseSvgComponent } from '../svg/close-svg.component';
import { TrashSvgComponent } from '../svg/trash-svg.component';

@Component({
  selector: 'app-delete-basket-item-modal',
  standalone: true,
  imports: [
    CommonModule,
    CloseSvgComponent,
    BasketDedikeeContentComponent,
    PricePipe,
    TrashSvgComponent,
  ],
  templateUrl: './delete-basket-item-modal.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DeleteBasketItemModalComponent {
  private readonly ngbActiveModal = inject(NgbActiveModal);

  item: InputSignal<OrderItem | undefined> = input();

  onDelete = output();

  close(): void {
    this.ngbActiveModal.close();
  }

  delete() {
    this.onDelete.emit();
  }
}
