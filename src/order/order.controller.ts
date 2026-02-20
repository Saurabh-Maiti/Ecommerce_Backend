import { Body, Controller, Post, Req, UseGuards } from '@nestjs/common';
import { CreateOrderDto } from './dto/CreateOrder.dto';
import { AuthGuard } from 'src/auth/guards/auth.guard';
import { OrderService } from './order.service';

@Controller('order')
export class OrderController {
  constructor(private readonly orderService: OrderService) {}

  @UseGuards(AuthGuard)
  @Post('place-order')
  async placeOrder(@Req() req, @Body() createOrderDto: CreateOrderDto) {
    // `AuthGuard` attaches the JWT payload to `req.user`.
    // The payload uses `sub` as the user identifier, so we read from `sub`.
    const userId = req.user.sub;

    const order = await this.orderService.createOrder(userId, createOrderDto);

    return {
      message: 'Order placed successfully',
      data: order,
    };
  }
}
