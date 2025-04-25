import { inject, Injectable } from '@angular/core';
import {
  NgbModal,
  NgbModalOptions,
  NgbModalRef,
} from '@ng-bootstrap/ng-bootstrap';

interface ModalOptions {
  component: unknown;
  data?: Record<string, unknown>;
  options?: NgbModalOptions;
}

@Injectable({
  providedIn: 'root',
})
export class ModalService {
  private readonly ngbModal = inject(NgbModal);

  open({ component, data, options }: ModalOptions): NgbModalRef {
    const modalRef = this.ngbModal.open(component, {
      fullscreen: 'md',
      centered: true,
      size: 'lg',
      ...options,
    });

    if (data) {
      Object.entries(data).forEach(([key, value]) => {
        modalRef.componentInstance[key] = value;
      });
    }

    return modalRef;
  }
}
