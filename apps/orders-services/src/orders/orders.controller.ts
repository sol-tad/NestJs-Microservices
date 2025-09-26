import { Controller, Inject } from '@nestjs/common';
import { ClientProxy, MessagePattern } from '@nestjs/microservices';
import { MICROSERVICES } from 'src/constants';

@Controller('orders')
export class OrdersController {
  constructor(
    @Inject(MICROSERVICES.PRODUCT_REDIS_CLIENT)
    private productRedisClient: ClientProxy,
  ) {}
  @MessagePattern('create-order')
  createOrder(order: any) {
    console.log({ message: 'Order recived on order microservice', order });

    this.productRedisClient.emit('order.created', order);//publish message

    return { message: 'Order created!', order };
  }
}
