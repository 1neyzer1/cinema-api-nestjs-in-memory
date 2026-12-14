import { Module } from '@nestjs/common';
import { ShowingsStoreService } from './showings-store.service.js';

@Module({
  providers: [ShowingsStoreService],
  exports: [ShowingsStoreService],
})
export class ShowingsStoreModule {}
