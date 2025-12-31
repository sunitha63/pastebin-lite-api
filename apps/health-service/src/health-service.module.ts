import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongoModule } from 'lib/common/src/mongo.module';
import { HealthServiceController } from './health-service.controller';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    MongoModule,
  ],
  controllers: [HealthServiceController],
})
export class HealthServiceModule {}
