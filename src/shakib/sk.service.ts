import { Injectable } from '@nestjs/common';

@Injectable()
export class SkService {
  getHello(): string {
    return 'Hello World!';
  }
}
