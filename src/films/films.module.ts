import { Module } from '@nestjs/common';
import { ShowingsStoreModule } from '../showings/showings-store.module.js';
import { FilmsController } from './films.controller.js';
import { FilmsService } from './films.service.js';

@Module({
  imports: [ShowingsStoreModule],
  controllers: [FilmsController],
  providers: [FilmsService],
  exports: [FilmsService],
})
export class FilmsModule {}
