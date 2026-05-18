import { Module } from '@nestjs/common';
import { MarufController } from './maruf.controller';
import { MarufService } from './maruf.service';

@Module({
    imports: [],
    controllers: [MarufController],
    providers: [MarufService],
})
export class MarufModule { }
