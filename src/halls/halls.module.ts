import { Module } from '@nestjs/common';
import { ShowingsStoreModule } from '../showings/showings-store.module.js';
import { HallsController } from './halls.controller.js';
import { HallsService } from './halls.service.js';

@Module({
  imports: [ShowingsStoreModule],
  controllers: [HallsController],
  providers: [HallsService],
  exports: [HallsService],
})
export class HallsModule {}
