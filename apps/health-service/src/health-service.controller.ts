import { Controller, Get } from '@nestjs/common';
import mongoose from 'mongoose';

@Controller('api/healthz')
export class HealthServiceController {
  @Get()
  async health() {
    return {
      ok: mongoose.connection.readyState === 1,
    };
  }
}
