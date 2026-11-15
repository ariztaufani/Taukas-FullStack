import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateTransaksiDto } from './dto/create-transaksi.dto.js';
import { UpdateTransaksiDto } from './dto/update-transaksi.dto.js';
import { Transaksi } from './entities/transaksi.entity.js';

@Injectable()
export class TransaksiService {
  private daftarTransaksi: Transaksi[] = [
    {
      id: 1,
      judul: 'Kas Awal Buku',
      jumlah: 500000,
      tipe: 'masuk',
      kategori: 'Kas/Tunai',
      tanggal: '01/10/2026',
    },
  ];

  private hitungSaldo(): number {
    return this.daftarTransaksi.reduce((total, item) => {
      return item.tipe === 'masuk' ? total + item.jumlah : total - item.jumlah;
    }, 0);
  }

  create(createTransaksiDto: CreateTransaksiDto): Transaksi {
    if (createTransaksiDto.tipe === 'keluar' && createTransaksiDto.jumlah > this.hitungSaldo()) {
      throw new BadRequestException('Saldo kas tidak mencukupi untuk mencatat pengeluaran ini');
    }

    const transaksiBaru: Transaksi = {
      id: Date.now(),
      judul: createTransaksiDto.judul,
      jumlah: createTransaksiDto.jumlah,
      tipe: createTransaksiDto.tipe,
      kategori: createTransaksiDto.kategori,
      tanggal: createTransaksiDto.tanggal ?? new Date().toLocaleDateString('id-ID'),
    };

    this.daftarTransaksi.push(transaksiBaru);
    return transaksiBaru;
  }

  findAll(): Transaksi[] {
    return this.daftarTransaksi;
  }

  findOne(id: number): Transaksi {
    const transaksi = this.daftarTransaksi.find((item) => item.id === id);
    if (!transaksi) {
      throw new NotFoundException(`Transaksi dengan ID ${id} tidak ditemukan`);
    }
    return transaksi;
  }

  update(id: number, updateTransaksiDto: UpdateTransaksiDto): Transaksi {
    const transaksi = this.findOne(id);
    if (updateTransaksiDto.judul !== undefined) {
      transaksi.judul = updateTransaksiDto.judul;
    }
    return transaksi;
  }

  remove(id: number): { message: string } {
    const index = this.daftarTransaksi.findIndex((item) => item.id === id);
    if (index === -1) {
      throw new NotFoundException(`Transaksi dengan ID ${id} tidak ditemukan`);
    }
    this.daftarTransaksi.splice(index, 1);
    return { message: `Transaksi dengan ID ${id} berhasil dihapus` };
  }
}