import { Type } from 'class-transformer';
import { IsNotEmpty, IsNumber, Min } from 'class-validator';

export class AddToCartDto {
  @IsNumber()
  @IsNotEmpty()
  @Type(() => Number)
  productId!: number;
  @IsNumber()
  @Min(1)
  @Type(() => Number)
  quantity!: number;
}
