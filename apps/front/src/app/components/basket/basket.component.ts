import {
  ChangeDetectionStrategy,
  Component,
  inject,
  OnDestroy,
  OnInit,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Dedication, DedicationPrice, OrderItem } from '../../models/api';
import { PricePipe } from '../../pipes/price.pipe';
import { BasketService } from '../../services/basket.service';
import { HeaderService } from '../../services/header.service';
import { ModalService } from '../../services/modal.service';
import { OrderService } from '../../services/order.service';
import { BasketDedikeeContentComponent } from '../basket-dedikee-content/basket-dedikee-content.component';
import { BasketRecapComponent } from '../basket-recap/basket-recap.component';
import { DedikeeWarningComponent } from '../dedikee-warning/dedikee-warning.component';
import { MessageCardComponent } from '../message-card/message-card.component';
import { TrashSvgComponent } from '../svg/trash-svg.component';
import { CommonModule } from '@angular/common';
import { BasketSvgComponent } from "../svg/basket-svg.component";

@Component({
  selector: 'app-basket',
  standalone: true,
  imports: [
    PricePipe,
    RouterLink,
    MessageCardComponent,
    BasketRecapComponent,
    BasketDedikeeContentComponent,
    DedikeeWarningComponent,
    TrashSvgComponent,
    CommonModule,
    BasketSvgComponent
],
  templateUrl: './basket.component.html',
  styleUrl: './basket.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BasketComponent implements OnInit, OnDestroy {
  private headerService: HeaderService = inject(HeaderService);
  private basketService: BasketService = inject(BasketService);
  private modalService = inject(ModalService);
  private readonly toastrService = inject(ToastrService);
  private readonly orderService = inject(OrderService);

  basketItems = this.basketService.items;

  ngOnInit(): void {
    this.headerService.setHeaderType('dark');
    this.headerService.setScrollEffect(true);
  }

  ngOnDestroy(): void {
    this.headerService.setHeaderType('light');
    this.headerService.setScrollEffect(false);
  }

  async deleteItem(item: OrderItem): Promise<void> {
    const { DeleteBasketItemModalComponent } = await import(
      '../delete-basket-item-modal/delete-basket-item-modal.component'
    );

    const modalRef = this.modalService.open({
      component: DeleteBasketItemModalComponent,
      data: { item: signal(item) },
      options: { modalDialogClass: 'delete-basket-item-modal' },
    });

    modalRef.componentInstance.onDelete.subscribe(() => {
      this.orderService.deleteOrderItem(item.id);
      modalRef.close();
      this.toastrService.success('', 'Cet article a bien été supprimé');
    });
  }
 isPersonalized(dedication: Dedication): boolean {
  return dedication.price !== DedicationPrice.standard;
}
}
