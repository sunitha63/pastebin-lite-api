// Libraries
import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

import { PasteServiceModule } from './paste-service.module';

async function bootstrap() {
  const app = await NestFactory.create(PasteServiceModule);

  // Global validation
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  const configService = app.get(ConfigService);

  const port = configService.get('PASTE_SERVICE_PORT');
  const ALLOWED_ORIGINS = configService.get('ALLOWED_ORIGINS');

  // CORS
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

  // Swagger
  const swaggerConfig = new DocumentBuilder()
    .setTitle('Paste Service API')
    .setDescription('Paste creation and retrieval service')
    .setVersion('1.0.0')
    .addTag('paste-service')
    .build();

  const document = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('/v0/api/docs', app, document);

  await app.listen(port);
}
bootstrap();
