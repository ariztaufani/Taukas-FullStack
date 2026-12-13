import { IsString, MaxLength, MinLength } from 'class-validator';

export class ParseTransaksiDto {
  @IsString()
  @MinLength(3, { message: 'Teks minimal 3 karakter' })
  @MaxLength(500, { message: 'Teks maksimal 500 karakter' })
  text: string;
}