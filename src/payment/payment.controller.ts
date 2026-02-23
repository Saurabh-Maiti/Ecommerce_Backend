import {
  Body,
  Controller,
  Post,
  UseGuards,
  Req,
} from '@nestjs/common';
import { PaymentService } from './payment.service';
import { AuthGuard } from 'src/auth/guards/auth.guard';

@Controller('payments')
export class PaymentController {
  constructor(private readonly paymentService: PaymentService) {}

  @UseGuards(AuthGuard)
  @Post('create-session')
  async createCheckoutSession(
    @Body('orderId') orderId: number,
    @Req() req,
  ) 
  {
    return this.paymentService.createCheckoutSession(orderId);
  }
}