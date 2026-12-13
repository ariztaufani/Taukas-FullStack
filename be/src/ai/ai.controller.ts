import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { AiService } from './ai.service.js';
import { ParseTransaksiDto } from './dto/parse-transaksi.dto.js';

@UseGuards(JwtAuthGuard)
@Controller('ai')
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post('parse-transaksi')
  parseTransaksi(@Body() dto: ParseTransaksiDto) {
    return this.aiService.parseTransaksi(dto.text);
  }
}