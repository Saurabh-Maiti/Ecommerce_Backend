import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { OrderEntity } from './entities/order.entity';
import { Repository } from 'typeorm';
import { OrderItemEntity } from './entities/order-item.entity';
import { CreateOrderDto } from './dto/CreateOrder.dto';
import { ProductEntity } from 'src/products/entities/product.entity';
import { OrderStatus } from 'src/common/Enums/order-status.enum';

@Injectable()
export class OrderService {
  constructor(
    @InjectRepository(OrderEntity)
    private readonly orderRepository: Repository<OrderEntity>,
    @InjectRepository(OrderItemEntity)
    private readonly orderItemRepository: Repository<OrderItemEntity>,
    @InjectRepository(ProductEntity)
    private readonly productRepository: Repository<ProductEntity>
  ) {}

  async createOrder(userId:number,createOrderDto:CreateOrderDto){
    const {productId,quantity}=createOrderDto;
    const product=await this.productRepository.findOne({
        where:{id:productId}
    })

    if(!product){
        throw new BadRequestException('Product not found');
    }
    if(product.stock<quantity){
        throw new BadRequestException('Insufficient stock');
    }
    product.stock-=quantity;
    await this.productRepository.save(product);
    const totalAmount=(product.price)*quantity;
    const order=this.orderRepository.create({
        userId,
        totalAmount,
        status:OrderStatus.Pending
    })

    const savedOrder=await this.orderRepository.save(order);

    const orderItem=this.orderItemRepository.create({
        orderId:savedOrder.id,
        productId:product.id,
        quantity,
        priceAtPurchase:product.price
    })
    await this.orderItemRepository.save(orderItem);
    return savedOrder;
  }
}
