import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { ConfigService } from '@nestjs/config';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);

  // Configure microservice
  const microserviceOptions: MicroserviceOptions = {
    transport: Transport.TCP,
    options: {
      host: configService.get<string>('AUTH_SERVICE_HOST', 'localhost'),
      port: configService.get<number>('AUTH_SERVICE_PORT', 3001),
    },
  };

  app.connectMicroservice(microserviceOptions);

  await app.startAllMicroservices();
  await app.listen(0); // Start HTTP server on random port for health checks
  
  const port = configService.get<number>('AUTH_SERVICE_PORT', 3001);
  console.log(`🔐 Authentication service is running on TCP port: ${port}`);
}

bootstrap();
