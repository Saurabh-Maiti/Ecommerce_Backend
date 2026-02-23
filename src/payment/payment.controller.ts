import {
  Body,
  Controller,
  Post,
  UseGuards,
  Req,
  Res,
  Headers,
} from '@nestjs/common';

import { PaymentService } from './payment.service';
import { AuthGuard } from 'src/auth/guards/auth.guard';

import { Request, Response } from 'express';
import Stripe from 'stripe';

@Controller('payments')
export class PaymentController {
  constructor(private readonly paymentService: PaymentService) {}

  @UseGuards(AuthGuard)
  @Post('create-session')
  async createCheckoutSession(@Body('orderId') orderId: number, @Req() req) {
    return this.paymentService.createCheckoutSession(orderId);
  }

  @Post('webhook')
  async handleWebhook(
    @Req() req,
    @Res() res,
    @Headers('stripe-signature') signature: string,
  ) {
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

    let event: Stripe.Event;

    try {
      event = stripe.webhooks.constructEvent(
        req.body,
        signature,
        process.env.STRIPE_WEBHOOK_SECRET!,
      );
    } catch (err) {
      return res.status(400).send(`Webhook Error: ${err.message}`);
    }

    if (event.type === 'checkout.session.completed') {
      const session = event.data.object as Stripe.Checkout.Session;
      const orderId = session.metadata?.orderId;

      await this.paymentService.handleSuccessfulPayment(Number(orderId));
    }

    return res.status(200).json({ received: true });
  }
}
