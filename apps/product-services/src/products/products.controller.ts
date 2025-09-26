import { Controller } from '@nestjs/common';
import { EventPattern, MessagePattern } from '@nestjs/microservices';

@Controller('products')
export class ProductsController {
  @MessagePattern('get_product') //for tcp communication
  getProduct(id: number) {
    return { id, name: 'Laptop', price: 1000 };
  }

  //publisher/subscriber mechanithm

  @EventPattern('order.created')
  async updateStock(order: { id: number; productId: number }) {
    console.log('Checking stock for the product id->😒😒 ', order.productId);

    console.log('Stock updated');
  }
}
