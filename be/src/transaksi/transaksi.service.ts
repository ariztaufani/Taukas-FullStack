import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateTransaksiDto } from './dto/create-transaksi.dto.js';
import { UpdateTransaksiDto } from './dto/update-transaksi.dto.js';

@Injectable()
export class TransaksiService {
  constructor(private readonly prisma: PrismaService) {}

  private async hitungSaldo(): Promise<number> {
    const semuaTransaksi = await this.prisma.transaksi.findMany();
    return semuaTransaksi.reduce((total, item) => {
      return item.tipe === 'masuk' ? total + item.jumlah : total - item.jumlah;
    }, 0);
  }

  async create(createTransaksiDto: CreateTransaksiDto) {
    if (createTransaksiDto.tipe === 'keluar') {
      const saldoSekarang = await this.hitungSaldo();
      if (createTransaksiDto.jumlah > saldoSekarang) {
        throw new BadRequestException('Saldo kas tidak mencukupi untuk mencatat pengeluaran ini');
      }
    }

    return this.prisma.transaksi.create({
      data: {
        judul: createTransaksiDto.judul,
        jumlah: createTransaksiDto.jumlah,
        tipe: createTransaksiDto.tipe,
        kategori: createTransaksiDto.kategori,
        tanggal: createTransaksiDto.tanggal ?? new Date().toLocaleDateString('id-ID'),
      },
    });
  }

  findAll() {
    return this.prisma.transaksi.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: number) {
    const transaksi = await this.prisma.transaksi.findUnique({
      where: { id },
    });
    if (!transaksi) {
      throw new NotFoundException(`Transaksi dengan ID ${id} tidak ditemukan`);
    }
    return transaksi;
  }

  async update(id: number, updateTransaksiDto: UpdateTransaksiDto) {
    try {
      return await this.prisma.transaksi.update({
        where: { id },
        data: {
          judul: updateTransaksiDto.judul,
        },
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new NotFoundException(`Transaksi dengan ID ${id} tidak ditemukan`);
      }
      throw error;
    }
  }

  async remove(id: number) {
    try {
      await this.prisma.transaksi.delete({
        where: { id },
      });
      return { message: `Transaksi dengan ID ${id} berhasil dihapus` };
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new NotFoundException(`Transaksi dengan ID ${id} tidak ditemukan`);
      }
      throw error;
    }
  }
}