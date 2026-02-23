import { BadRequestException, Injectable } from '@nestjs/common';
import { CartEntity } from './entities/cart.entity';
import { Repository } from 'typeorm';
import { CartItemEntity } from './entities/cart-Item.entity';
import { UserEntity } from 'src/users/entities/user.entity';
import { ProductEntity } from 'src/products/entities/product.entity';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class CartService {
  constructor(
    @InjectRepository(CartEntity)
    private readonly cartRepository: Repository<CartEntity>,
    @InjectRepository(CartItemEntity)
    private readonly cartItemRepository: Repository<CartItemEntity>,
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,
    @InjectRepository(ProductEntity)
    private readonly productRepository: Repository<ProductEntity>,
  ) {}

  // Add to Cart
  async addToCart(userId: number, productId: number, quantity: number) {
    const product = await this.productRepository.findOne({
      where: { id: productId },
    });

    if (!product) {
      throw new BadRequestException('Product not found');
    }

    if (product.stock < quantity) {
      throw new BadRequestException('Not enough stock available');
    }

    let cart = await this.cartRepository.findOne({
      where: { user: { id: userId } },
      relations: ['items', 'items.product'],
    });

    if (!cart) {
      const user = await this.userRepository.findOne({ where: { id: userId } });

      cart = this.cartRepository.create({
        user: user!,
        items: [],
      });
    }

    const existingItem = cart.items?.find(
      (item) => item.product.id === productId,
    );

    if (existingItem) {
      const newQuantity = existingItem.quantity + quantity;

      if (product.stock < newQuantity) {
        throw new BadRequestException('Stock limit exceeded');
      }

      existingItem.quantity = newQuantity;
    } else {
      const cartItem = this.cartItemRepository.create({
        product,
        quantity,
      });

      if (!cart.items) {
        cart.items = [];
      }

      cart.items.push(cartItem);
    }

    await this.cartRepository.save(cart);

    return this.getCart(userId);
  }

  //  GET CART
  async getCart(userId: number) {
    const cart = await this.cartRepository.findOne({
      where: { user: { id: userId } },
      relations: ['items', 'items.product'],
    });

    if (!cart || !cart.items.length) {
      return { items: [], total: 0 };
    }

    const items = cart.items.map((item) => {
      const subtotal = Number(item.product.price) * item.quantity;

      return {
        itemId: item.id,
        productId: item.product.id,
        name: item.product.name,
        price: item.product.price,
        quantity: item.quantity,
        subtotal,
      };
    });

    const total = items.reduce((sum, item) => sum + item.subtotal, 0);

    return { items, total };
  }

  //  UPDATE QUANTITY
  async updateQuantity(userId: number, itemId: number, quantity: number) {
    const item = await this.cartItemRepository.findOne({
      where: { id: itemId },
      relations: ['product', 'cart', 'cart.user'],
    });

    if (!item || item.cart.user.id !== userId) {
      throw new BadRequestException('Cart item not found');
    }

    if (item.product.stock < quantity) {
      throw new BadRequestException('Not enough stock');
    }

    item.quantity = quantity;

    await this.cartItemRepository.save(item);

    return this.getCart(userId);
  }

  //  REMOVE ITEM
  async removeItem(userId: number, itemId: number) {
    const item = await this.cartItemRepository.findOne({
      where: { id: itemId },
      relations: ['cart', 'cart.user'],
    });

    if (!item || item.cart.user.id !== userId) {
      throw new BadRequestException('Cart item not found');
    }

    await this.cartItemRepository.remove(item);

    return this.getCart(userId);
  }

  //  CLEAR CART
  async clearCart(userId: number) {
    const cart = await this.cartRepository.findOne({
      where: { user: { id: userId } },
      relations: ['items'],
    });

    if (!cart) return;

    await this.cartItemRepository.remove(cart.items);

    return { message: 'Cart cleared successfully' };
  }
}

