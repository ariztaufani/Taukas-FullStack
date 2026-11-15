import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { TransaksiModule } from './transaksi/transaksi.module.js';

@Module({
  imports: [TransaksiModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
