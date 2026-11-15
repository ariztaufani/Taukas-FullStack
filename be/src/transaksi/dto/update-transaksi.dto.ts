import { IsOptional, IsString, MinLength } from 'class-validator';

export class UpdateTransaksiDto {
  @IsOptional()
  @IsString()
  @MinLength(3)
  judul?: string;
}