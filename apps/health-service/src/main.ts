import { NestFactory } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { HealthServiceModule } from './health-service.module';

async function bootstrap() {
  const app = await NestFactory.create(HealthServiceModule);

  const configService = app.get(ConfigService);
  const port = configService.get<number>('HEALTH_SERVICE_PORT');

  if (!port) {
    throw new Error('❌ HEALTH_SERVICE_PORT is not defined in .env');
  }

  const swaggerConfig = new DocumentBuilder()
    .setTitle('Health Service')
    .setDescription('System health checks')
    .setVersion('1.0.0')
    .addTag('health')
    .build();

  const document = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('/v0/api/docs', app, document);

  await app.listen(port);
}
bootstrap();
