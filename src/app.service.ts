import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Welcome to the E-commerce API!';
  }
  getPaymentSuccess(): string {
    return 'Payment successful! Thank you for your purchase.';
  }
  getPaymentCancelled(): string {
    return 'Payment cancelled. Your order has not been processed.';
  }
}
