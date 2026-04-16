import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { lastValueFrom } from 'rxjs';
import { environment } from '../../environments/environment';

type ApiError = { message?: string };

// --- DTOs ---
export interface RegisterPayload {
  email: string;
  password: string;
}
export interface RegisterResponse {
  id: string;
  email: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export type PreferenceType = 'none' | 'email' | 'sms' | 'both';

export interface UserAddressDto {
  line1: string | null;
  postalCity: string | null;
  country: string | null;
}

export interface UserProfileDto {
  firstName: string | null;
  lastName: string | null;
  fullName: string | null;
  phone: string | null;
  address: UserAddressDto | null;
  preference: PreferenceType | null;
}

export interface UserDto {
  id: string;
  email: string | null;
  provider: 'local' | 'google' | 'facebook' | 'apple';
  profile: UserProfileDto | null;
  createdAt: string;
  updatedAt: string | null;
}

export interface LoginResponse {
  user: UserDto;
}

export interface ForgotPasswordPayload {
  email: string;
}
export interface ForgotPasswordResponse {
  ok: true;
}

export interface ResetPasswordPayload {
  token: string;
  newPassword: string;
}
export interface ResetPasswordResponse {
  ok: true;
}

export interface UpdateProfileAddressPayload {
  line1?: string;
  postalCity?: string;
  country?: string;
}

export interface UpdateProfilePayload {
  email?: string;
  firstName?: string;
  lastName?: string;
  phone?: string;
  address?: UpdateProfileAddressPayload;
  preference?: PreferenceType;
}

export type UpdateProfileResponse = UserDto;
export type GetUserResponse = UserDto;

export type DedicationPrice = 'STANDARD' | 'WITH_OPTIONS' | 'PREMIUM';
export type DedicationRecipient = 'ME' | 'RELATIVE';
export type DedicationStatus =
  | 'NEW'
  | 'TO_CONTROL'
  | 'TO_UPDATE'
  | 'READY_TO_SEND'
  | 'SENT'
  | 'REFUSED';

export interface UserDedicationDto {
  orderNumber: any;
  id: string;
  appUserId: string | null;
  type: string;
  subType: string | null;
  recipient: DedicationRecipient;
  from: string | null;
  to: string;
  complementaryInformation: string | null;
  age: number | null;
  createdAt: string;
  price: DedicationPrice;
  videoUrl: string | null;
  status?: DedicationStatus | null;
}

@Injectable({ providedIn: 'root' })
export class AuthApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = environment.apiUrl;

  async register(payload: RegisterPayload): Promise<RegisterResponse> {
    try {
      return await lastValueFrom(
        this.http.post<RegisterResponse>(`${this.baseUrl}/auth/register`, payload)
      );
    } catch (e) {
      throw this.mapError(e);
    }
  }

  async login(payload: LoginPayload): Promise<LoginResponse> {
    try {
      return await lastValueFrom(
        this.http.post<LoginResponse>(`${this.baseUrl}/auth/login`, payload)
      );
    } catch (e) {
      throw this.mapError(e);
    }
  }

  async forgotPassword(
    payload: ForgotPasswordPayload
  ): Promise<ForgotPasswordResponse> {
    try {
      return await lastValueFrom(
        this.http.post<ForgotPasswordResponse>(
          `${this.baseUrl}/auth/forgot-password`,
          payload
        )
      );
    } catch (e) {
      throw this.mapError(e);
    }
  }

  async resetPassword(
    payload: ResetPasswordPayload
  ): Promise<ResetPasswordResponse> {
    try {
      return await lastValueFrom(
        this.http.post<ResetPasswordResponse>(
          `${this.baseUrl}/auth/reset-password`,
          payload
        )
      );
    } catch (e) {
      throw this.mapError(e);
    }
  }

  async updateProfile(
    userId: string,
    payload: UpdateProfilePayload
  ): Promise<UpdateProfileResponse> {
    try {
      return await lastValueFrom(
        this.http.put<UpdateProfileResponse>(
          `${this.baseUrl}/users/${userId}`,
          payload
        )
      );
    } catch (e) {
      throw this.mapError(e);
    }
  }

  async getUserById(userId: string): Promise<GetUserResponse> {
    try {
      return await lastValueFrom(
        this.http.get<GetUserResponse>(`${this.baseUrl}/users/${userId}`)
      );
    } catch (e) {
      throw this.mapError(e);
    }
  }

  async getUserDedications(userId: string): Promise<UserDedicationDto[]> {
    try {
      return await lastValueFrom(
        this.http.get<UserDedicationDto[]>(
          `${this.baseUrl}/users/${userId}/dedications`
        )
      );
    } catch (e) {
      throw this.mapError(e);
    }
  }

  private mapError(err: unknown): { status: number; message: string } {
    if (err instanceof HttpErrorResponse) {
      const api = (err.error ?? {}) as ApiError;
      return {
        status: err.status,
        message: api.message ?? 'UNKNOWN_ERROR',
      };
    }

    return { status: 0, message: 'UNKNOWN_ERROR' };
  }
}