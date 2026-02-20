import { Module } from '@nestjs/common';
import { ProductsService } from './products.service';
import { ProductsController } from './products.controller';
import { AuthModule } from 'src/auth/auth.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductEntity } from './entities/product.entity';

@Module({
  imports: [AuthModule,
    TypeOrmModule.forFeature([ProductEntity])
  ],
  providers: [ProductsService],
  controllers: [ProductsController]
})
export class ProductsModule {}
