import { Body, Controller, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { CreateOrderDto } from './dto/CreateOrder.dto';
import { AuthGuard } from 'src/auth/guards/auth.guard';
import { OrderService } from './order.service';

@Controller('order')
export class OrderController {
  constructor(private readonly orderService: OrderService) {}

  @UseGuards(AuthGuard)
  @Post('place-order')
  async checkout(@Req() req) {
    const userId = req.user.sub;

    const order = await this.orderService.checkout(userId);

    return {
      message: 'Order placed successfully',
      data: order,
    };
  }
}
