import { Injectable } from '@nestjs/common';

@Injectable()
export class HealthServiceService {
  getHello(): string {
    return 'Hello World!';
  }
}
