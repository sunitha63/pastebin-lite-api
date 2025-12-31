import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule, ConfigService } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule, // IMPORTANT
    MongooseModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        const uri = configService.get<string>('TEST_MONGODB_URI');

        if (!uri) {
          throw new Error('TEST_MONGODB_URI is not defined');
        }

        return { uri };
      },
    }),
  ],
})
export class MongoModule {}
