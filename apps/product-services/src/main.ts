import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';

async function bootstrap() {

  //tcp channel
  const tcpMicroservice =
    await NestFactory.createMicroservice<MicroserviceOptions>(AppModule, {
      transport: Transport.TCP,
      options: {
        port: 4002,
      },
    });
  

  //message broker
  const redisMicroservice =
    await NestFactory.createMicroservice<MicroserviceOptions>(AppModule, {
      transport:Transport.REDIS,
      options:{
        host:"localhost",
        port:6379
      }
    });

    // await app.listen();
    await Promise.all([tcpMicroservice.listen(),redisMicroservice.listen()])
    console.log('Products microservice is running on port 4002(TCP) and on port 6379(REDIS)');
}

bootstrap();
