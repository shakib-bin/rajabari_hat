import { Module } from '@nestjs/common';
import { SkModule } from './shakib/sk.module';

@Module({
  imports: [SkModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
