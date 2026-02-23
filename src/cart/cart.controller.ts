import {
  Body,
  Controller,
  Patch,
  Post,
  Req,
  UseGuards,
  Param,
  ParseIntPipe,
} from '@nestjs/common';
import { AuthGuard } from 'src/auth/guards/auth.guard';
import { AddToCartDto } from './dto/addToCart.dto';
import { CartService } from './cart.service';
import { UpdateCartDto } from './dto/updateCart.Dto';

@Controller('cart')
export class CartController {
  constructor(private readonly cartService: CartService) {}

  @UseGuards(AuthGuard)
  @Post('add_to_cart')
  addToCart(@Req() req, @Body() addToCartDto: AddToCartDto) {
    return this.cartService.addToCart(
      req.user.sub,
      addToCartDto.productId,
      addToCartDto.quantity,
    );
  }

  @UseGuards(AuthGuard)
  @Patch('Update-item/:itemId')
  updateCart(
    @Req() req,
    @Param('itemId', ParseIntPipe) itemId: number,
    @Body() updateCartDto: UpdateCartDto,
  ) {
    return this.cartService.updateQuantity(
      req.user.sub,
      itemId,
      updateCartDto.quantity,
    );
  }
}
