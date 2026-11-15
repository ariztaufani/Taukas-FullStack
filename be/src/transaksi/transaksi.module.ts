import { Module } from '@nestjs/common';
import { TransaksiService } from './transaksi.service.js';
import { TransaksiController } from './transaksi.controller.js';

@Module({
  controllers: [TransaksiController],
  providers: [TransaksiService],
})
export class TransaksiModule {}
