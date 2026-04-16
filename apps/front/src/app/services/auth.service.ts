import { inject, Injectable } from '@angular/core';
import {
  AuthApiService,
  RegisterPayload,
  RegisterResponse,
  LoginPayload,
  LoginResponse,
  ResetPasswordPayload,
  ResetPasswordResponse,
  ForgotPasswordPayload,
  ForgotPasswordResponse,
  UpdateProfilePayload,
  UpdateProfileResponse,
  GetUserResponse,
} from './auth-api.service';

function normalizeEmail(email: string): string {
  return (email ?? '').trim().toLowerCase();
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly authApi = inject(AuthApiService);

  register(payload: RegisterPayload): Promise<RegisterResponse> {
    return this.authApi.register({
      ...payload,
      email: normalizeEmail(payload.email),
    });
  }

  login(payload: LoginPayload): Promise<LoginResponse> {
    return this.authApi.login({
      ...payload,
      email: normalizeEmail(payload.email),
    });
  }

  forgotPassword(payload: ForgotPasswordPayload): Promise<ForgotPasswordResponse> {
    return this.authApi.forgotPassword({
      ...payload,
      email: normalizeEmail(payload.email),
    });
  }

  resetPassword(payload: ResetPasswordPayload): Promise<ResetPasswordResponse> {
    return this.authApi.resetPassword(payload);
  }

  updateProfile(
    userId: string,
    payload: UpdateProfilePayload
  ): Promise<UpdateProfileResponse> {
    return this.authApi.updateProfile(userId, {
      ...payload,
      ...(payload.email ? { email: normalizeEmail(payload.email) } : {}),
    });
  }

  getUserById(userId: string): Promise<GetUserResponse> {
    return this.authApi.getUserById(userId);
  }

  getUserDedications(userId: string) {
  return this.authApi.getUserDedications(userId);
}
logout() {
  localStorage.removeItem('auth_user');
  localStorage.removeItem('userId');
  localStorage.removeItem('email');
}

}