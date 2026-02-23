import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { OrderEntity } from './entities/order.entity';
import { DataSource, Repository } from 'typeorm';
import { OrderItemEntity } from './entities/order-item.entity';
import { CreateOrderDto } from './dto/CreateOrder.dto';
import { ProductEntity } from 'src/products/entities/product.entity';
import { OrderStatus } from 'src/common/Enums/order-status.enum';
import { CartEntity } from 'src/cart/entities/cart.entity';

@Injectable()
export class OrderService {
  constructor(
    private readonly dataSource: DataSource,

    @InjectRepository(OrderEntity)
    private readonly orderRepository: Repository<OrderEntity>,

    @InjectRepository(OrderItemEntity)
    private readonly orderItemRepository: Repository<OrderItemEntity>,

    @InjectRepository(ProductEntity)
    private readonly productRepository: Repository<ProductEntity>,

    @InjectRepository(CartEntity)
    private readonly cartRepository: Repository<CartEntity>,
  ) {}

  /*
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
  }*/

  async checkout(userId: number) {
    return this.dataSource.transaction(async (manager) => {
      const cart = await manager.findOne(CartEntity, {
        where: { user: { id: userId } },
        relations: ['items', 'items.product'],
      });

      if (!cart || !cart.items.length) {
        throw new BadRequestException('Cart is empty');
      }

      let totalAmount = 0;

      // Validate stock & calculate total
      for (const item of cart.items) {
        if (item.product.stock < item.quantity) {
          throw new BadRequestException(
            `Insufficient stock for ${item.product.name}`,
          );
        }

        totalAmount += Number(item.product.price) * item.quantity;
      }

      // Create order
      const order = manager.create(OrderEntity, {
        user: { id: userId },
        totalAmount,
        status: OrderStatus.Pending,
      });

      const savedOrder = await manager.save(order);

      // Create order items & reduce stock
      for (const item of cart.items) {
        const orderItem = manager.create(OrderItemEntity, {
          order: savedOrder,
          product: item.product,
          quantity: item.quantity,
          priceAtPurchase: item.product.price,
        });

        await manager.save(orderItem);

        item.product.stock -= item.quantity;
        await manager.save(item.product);
      }

      // Clear cart
      await manager.remove(cart.items);

      return savedOrder;
    });
  }
}
