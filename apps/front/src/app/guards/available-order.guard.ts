import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { OrderService } from '../services/order.service';

export const availableOrderGuard: CanActivateFn = () => {
  const orderService = inject(OrderService);
  const router = inject(Router);

  const hasOrderId = !!orderService.hasOrderId;

  if (!hasOrderId) {
    router.navigate(['/']);
  }

  return hasOrderId;
};
