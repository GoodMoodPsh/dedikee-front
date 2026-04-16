import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { toast } from 'ngx-sonner';

export const authGuard: CanActivateFn = () => {
  const router = inject(Router);

  const authUser = localStorage.getItem('auth_user');
  const userId = localStorage.getItem('userId');
  const email = localStorage.getItem('email');

  const isAuthenticated = !!authUser && !!userId && !!email;

  if (isAuthenticated) {
    return true;
  }

  toast.error('Veuillez vous connecter.');
  return router.createUrlTree(['/login']);
};