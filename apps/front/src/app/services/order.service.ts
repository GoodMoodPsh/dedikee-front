import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class OrderService {
  fetchPaymentKey(): Promise<string> {
    // TODO: fetch payment key
    // next key pi_3RDfJvE9qlmL6Zbj1uZWhoOz_secret_U15ncBY6wQ7YCDjtKLiiiW3LH
    return Promise.resolve(
      'pi_3RDXoxE9qlmL6Zbj1kGlqjAN_secret_DSL4C1m8eTXdKpbT8kJVOJxD5'
    );
  }
}
