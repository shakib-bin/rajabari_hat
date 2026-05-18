import { Controller, Get } from '@nestjs/common';
import { SkService } from './sk.service';

@Controller()
export class SkController {
  constructor(private readonly skService: SkService) {}

  @Get()
  getHello(): string {
    return this.skService.getHello();
  }
}
