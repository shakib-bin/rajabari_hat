import { Module } from '@nestjs/common';
import { MarufModule } from './maruf/maruf.module';

@Module({
  imports: [MarufModule],
  controllers: [],
  providers: [],
})
export class AppModule { }
