import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('/Home')
  getHello(): string {
    return this.appService.getHello();
  }
  @Get('/payment-success')
  getPaymentSuccess(){
    return this.appService.getPaymentSuccess();
  }
  @Get('/payment-cancel')
  getPaymentCancel(){
    return this.appService.getPaymentCancelled();
  }
}
