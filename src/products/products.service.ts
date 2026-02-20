import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateProductDto } from './dto/CreateProduct.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { ProductEntity } from './entities/product.entity';
import { Repository } from 'typeorm';
import { AddStockDto } from './dto/AddStock.dto';
import { ReduceStockDto } from './dto/ReduceStock.dto';
import { UpdateProductDto } from './dto/UpdateProduct.dto';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(ProductEntity)
    private readonly productRepository: Repository<ProductEntity>,
  ) {}

  async createProductService(createProductDto: CreateProductDto) {
    const checkExisting = await this.productRepository.findOne({
      where: { sku: createProductDto.sku },
    });
    if (checkExisting) {
      throw new BadRequestException('Product with the same SKU already exists');
    }
    const product = this.productRepository.create(createProductDto);
    return this.productRepository.save(product);
  }

  async addStock(addStockdto: AddStockDto) {
    const { sku, stock } = addStockdto;

    const product = await this.productRepository.findOne({
      where: { sku },
    });

    if (!product) {
      throw new BadRequestException('Product not found');
    }

    product.stock += stock;

    return this.productRepository.save(product);
  }

  async reduceStock(reduceStockDto: ReduceStockDto) {
    const { sku, stock } = reduceStockDto;
    const product = await this.productRepository.findOne({
      where: { sku },
    });
    if (!product) {
      throw new BadRequestException('Product not found');
    }
    if (product.stock < stock) {
      throw new BadRequestException('Insufficient stock');
    }
    product.stock -= stock;
    return this.productRepository.save(product);
  }

  async getAllProducts() {
    return this.productRepository.find();
  }

  async getProductById(id: number) {
    const product = await this.productRepository.findOne({
      where: { id },
    });
    if (!product) {
      throw new BadRequestException('Product not found');
    }
    return product;
  }

  async updateProduct(id: number, updateProductDto: UpdateProductDto) {
    const product = await this.productRepository.findOne({
      where: { id },
    });

    if (!product) {
      throw new BadRequestException('Product not found');
    }

    Object.assign(product, updateProductDto);

    return this.productRepository.save(product);
  }
}
