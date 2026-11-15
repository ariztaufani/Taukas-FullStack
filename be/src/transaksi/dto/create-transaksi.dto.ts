import { IsIn, IsNumber, IsOptional, IsString, Min, MinLength } from 'class-validator';
import type { TipeTransaksi } from '../entities/transaksi.entity.js';

export class CreateTransaksiDto {
  @IsString()
  @MinLength(3)
  judul: string;

  @IsNumber()
  @Min(1)
  jumlah: number;

  @IsIn(['masuk', 'keluar'])
  tipe: TipeTransaksi;

  @IsString()
  @MinLength(2)
  kategori: string;

  @IsOptional()
  @IsString()
  tanggal?: string;
}