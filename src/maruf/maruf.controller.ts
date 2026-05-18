import { Controller, Get } from '@nestjs/common';
import { MarufService } from './maruf.service';

@Controller('maruf')
export class MarufController {
    constructor(private readonly marufService: MarufService) { }

    @Get()
    getHello(): string {
        return this.marufService.getHello();
    }

    @Get('all')
    getAll(): string {
        return this.marufService.getAll();
    }
}
