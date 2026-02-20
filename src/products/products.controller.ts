import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from 'src/auth/guards/auth.guard';
import { Roles } from 'src/common/decorators/roles.decorator';
import { UserRoles } from 'src/common/Enums/user-roles.enum';
import { RolesGuard } from 'src/common/guards/roles.guard';
import { CreateProductDto } from './dto/CreateProduct.dto';
import { ProductsService } from './products.service';
import { AddStockDto } from './dto/AddStock.dto';
import { ReduceStockDto } from './dto/ReduceStock.dto';
import { UpdateProductDto } from './dto/UpdateProduct.dto';

@Controller('products')
export class ProductsController {
  constructor(private readonly productService: ProductsService) {}

  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRoles.Admin)
  @Post('create-product')
  async createProducts(@Body() createProductDto: CreateProductDto) {
    const product =
      await this.productService.createProductService(createProductDto);
    return {
      message: 'Product created successfully',
      data: product,
    };
  }

  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRoles.Admin)
  @Post('add-stock')
  async addStock(@Body() addStockdto: AddStockDto) {
    const product = await this.productService.addStock(addStockdto);
    return {
      message: 'Stock added successfully',
      data: product,
    };
  }

  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRoles.Admin)
  @Post('reduce-stock')
  async reduceStock(@Body() reduceStockDto: ReduceStockDto) {
    const product = await this.productService.reduceStock(reduceStockDto);
    return {
      message: 'Stock reduced successfully',
      data: product,
    };
  }

  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRoles.Admin, UserRoles.User)
  @Get('get-all-products')
  async getAllProducts() {
    const products = await this.productService.getAllProducts();
    return {
      message: 'Products retrieved successfully',
      data: products,
    };
  }
  
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRoles.Admin, UserRoles.User)
  @Get(':id')
  async getProductById(@Param('id') id: number) {
    const product = await this.productService.getProductById(id);
    return {
      message: 'Product retrieved successfully',
      data: product,
    };
  }

  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRoles.Admin)
  @Patch(':id')
  async updateProduct(
    @Param('id') id: number,
    @Body() updateProductDto: UpdateProductDto,
  ) {
    const product = await this.productService.updateProduct(
      Number(id),
      updateProductDto,
    );

    return {
      message: 'Product updated successfully',
      data: product,
    };
  }
}
