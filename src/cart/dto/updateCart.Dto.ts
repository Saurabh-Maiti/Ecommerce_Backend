import { Type } from "class-transformer";
import { IsNumber, Min } from "class-validator";

export class UpdateCartDto{
    
    @IsNumber()
    @Min(1)
    @Type(() => Number)
    quantity!:number;
}