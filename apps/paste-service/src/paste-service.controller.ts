import { Body, Controller, Get, Param, Post, Req } from '@nestjs/common';
import { CreatePasteDto } from './paste-service.dto';
import { PasteService } from './paste-service.service';
import { Request } from 'express';
import { getNow } from '../../../lib/common/src/time.util';

@Controller('pastes')
export class PasteController {
  constructor(private readonly service: PasteService) {}

  @Post()
  create(@Body() dto: CreatePasteDto) {
    return this.service.create(dto.content, dto.ttl_seconds, dto.max_views);
  }

  @Get(':id')
  fetch(@Param('id') id: string, @Req() req: Request) {
    return this.service.fetch(id, getNow(req));
  }
}
