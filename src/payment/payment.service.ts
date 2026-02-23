import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import Stripe from 'stripe';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { OrderEntity } from 'src/order/entities/order.entity';
import { OrderStatus } from 'src/common/Enums/order-status.enum';

@Injectable()
export class PaymentService {
  private stripe: Stripe;

  constructor(
    private configService: ConfigService,

    @InjectRepository(OrderEntity)
    private orderRepository: Repository<OrderEntity>,
  ) {
    this.stripe = new Stripe(
      this.configService.get<string>('STRIPE_SECRET_KEY')!,
    );
  }

  async createCheckoutSession(orderId: number) {
    const order = await this.orderRepository.findOne({
      where: { id: orderId },
      relations: ['items', 'items.product'],
    });

    if (!order) {
      throw new NotFoundException('Order not found');
    }

    if (order.status !== OrderStatus.Pending) {
      throw new BadRequestException('Order is not payable');
    }

    if (!order.items || order.items.length === 0) {
      throw new BadRequestException('Order has no items');
    }

    const session = await this.stripe.checkout.sessions.create({
      mode: 'payment',
      payment_method_types: ['card'],

      line_items: order.items.map((item) => ({
        price_data: {
          currency: 'inr',
          product_data: {
            name: item.product.name,
          },
          unit_amount: Math.round(Number(item.product.price) * 100),
        },
        quantity: item.quantity,
      })),

      metadata: {
        orderId: order.id.toString(),
      },

      success_url: 'http://localhost:3000/payment-success',
      cancel_url: 'http://localhost:3000/payment-cancel',
    });

    return {
      url: session.url,
    };
  }

  async handleSuccessfulPayment(orderId: number) {
    const order = await this.orderRepository.findOne({
      where: { id: orderId },
    });

    if (!order) {
      console.log('Order not found during webhook');
      return;
    }

    // Prevent duplicate updates (important)
    if (order.status === OrderStatus.Paid) {
      console.log('Order already marked as paid');
      return;
    }

    order.status = OrderStatus.Paid;

    await this.orderRepository.save(order);

    console.log(`Order ${orderId} marked as PAID`);
  }
}
