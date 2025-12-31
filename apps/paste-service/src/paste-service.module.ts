import { Module } from '@nestjs/common';
import { PasteController } from './paste-service.controller';
import { PasteService } from './paste-service.service';
import { Paste, PasteSchema } from './paste-service.schema';
import { MongooseModule } from '@nestjs/mongoose/dist/mongoose.module';
import { MongoModule } from 'lib/common/src/mongo.module';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    MongoModule,
    MongooseModule.forFeature([{ name: Paste.name, schema: PasteSchema }]),
  ],
  controllers: [PasteController],
  providers: [PasteService],
})
export class PasteServiceModule {}
