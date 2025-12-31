// Libraries
import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

import { ApiGatewayModule } from './api-gateway.module';

async function bootstrap() {
  const app = await NestFactory.create(ApiGatewayModule);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
    }),
  );

  const configService = app.get(ConfigService);
  const port = configService.get<number>('API_GATEWAY_PORT');
  const ALLOWED_ORIGINS = configService.get<string>('ALLOWED_ORIGINS');

  app.enableCors({
    origin: (origin, callback) => {
      if (
        !origin ||
        process.env.NODE_ENV === 'development' ||
        ALLOWED_ORIGINS === '*' ||
        ALLOWED_ORIGINS?.split(',').includes(origin)
      ) {
        callback(null, true);
      } else {
        callback(new Error('Not allowed by CORS'));
      }
    },
    credentials: true,
  });

  const swaggerConfig = new DocumentBuilder()
    .setTitle('Pastebin Lite API')
    .setDescription('Public API Gateway')
    .setVersion('1.0.0')
    .addTag('api-gateway')
    .build();

  const document = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('/v0/api/docs', app, document);

  await app.listen(port);
}
bootstrap();
