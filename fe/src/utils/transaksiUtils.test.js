import { describe, expect, it } from 'vitest';
import {
  filterTransaksi,
  hitungRingkasanSaldo,
  validasiInputTransaksi,
} from './transaksiUtils';

describe('hitungRingkasanSaldo', () => {
  it('menghitung total masuk, keluar, dan saldo dengan benar (happy path)', () => {
    // Arrange
    const data = [
      { id: 1, judul: 'Uang Saku', jumlah: 500000, tipe: 'masuk' },
      { id: 2, judul: 'Makan Siang', jumlah: 25000, tipe: 'keluar' },
      { id: 3, judul: 'Bonus', jumlah: 100000, tipe: 'masuk' },
    ];

    // Act
    const hasil = hitungRingkasanSaldo(data);

    // Assert
    expect(hasil).toEqual({
      totalMasuk: 600000,
      totalKeluar: 25000,
      totalSaldo: 575000,
    });
  });

  it('mengembalikan 0 semua jika daftar transaksi kosong (edge case)', () => {
    // Arrange
    const data = [];

    // Act
    const hasil = hitungRingkasanSaldo(data);

    // Assert
    expect(hasil).toEqual({
      totalMasuk: 0,
      totalKeluar: 0,
      totalSaldo: 0,
    });
  });

  it('mengabaikan item dengan jumlah negatif atau tidak valid (invalid input)', () => {
    // Arrange
    const data = [
      { id: 1, judul: 'Gaji', jumlah: 300000, tipe: 'masuk' },
      { id: 2, judul: 'Error Data', jumlah: -50000, tipe: 'keluar' },
      { id: 3, judul: 'Rusak', jumlah: 'abc', tipe: 'masuk' },
    ];

    // Act
    const hasil = hitungRingkasanSaldo(data);

    // Assert
    expect(hasil).toEqual({
      totalMasuk: 300000,
      totalKeluar: 0,
      totalSaldo: 300000,
    });
  });
});

describe('validasiInputTransaksi', () => {
  it('mengembalikan valid: true untuk judul dan jumlah yang sesuai (happy path)', () => {
    // Arrange
    const judul = 'Beli Buku';
    const jumlah = '75000';

    // Act
    const hasil = validasiInputTransaksi(judul, jumlah);

    // Assert
    expect(hasil).toEqual({ valid: true, error: null });
  });

  it('menolak judul yang kosong atau hanya berisi spasi (edge case)', () => {
    // Arrange
    const judul = '   ';
    const jumlah = 15000;

    // Act
    const hasil = validasiInputTransaksi(judul, jumlah);

    // Assert
    expect(hasil).toEqual({
      valid: false,
      error: 'Judul transaksi tidak boleh kosong',
    });
  });

  it('menolak jumlah transaksi bernilai 0 atau negatif (invalid input)', () => {
    // Arrange
    const judul = 'Bayar Parkir';
    const jumlah = -2000;

    // Act
    const hasil = validasiInputTransaksi(judul, jumlah);

    // Assert
    expect(hasil).toEqual({
      valid: false,
      error: 'Jumlah transaksi harus lebih dari 0',
    });
  });
});

describe('filterTransaksi', () => {
  const sampleData = [
    { id: 1, judul: 'Uang Saku Bulanan', kategori: 'Transfer', tipe: 'masuk', jumlah: 1000000 },
    { id: 2, judul: 'Kopi Susu', kategori: 'Jajan', tipe: 'keluar', jumlah: 20000 },
    { id: 3, judul: 'Print Tugas', kategori: 'Kuliah', tipe: 'keluar', jumlah: 15000 },
  ];

  it('menyaring transaksi berdasarkan kata kunci dan tipe secara case-insensitive (happy path)', () => {
    // Arrange
    const kataKunci = 'kopi';
    const tipeFilter = 'keluar';

    // Act
    const hasil = filterTransaksi(sampleData, kataKunci, tipeFilter);

    // Assert
    expect(hasil).toHaveLength(1);
    expect(hasil[0].judul).toBe('Kopi Susu');
  });

  it('mengembalikan seluruh data jika kata kunci kosong dan tipe semua (edge case)', () => {
    // Arrange
    const kataKunci = '';
    const tipeFilter = 'semua';

    // Act
    const hasil = filterTransaksi(sampleData, kataKunci, tipeFilter);

    // Assert
    expect(hasil).toHaveLength(3);
  });

  it('mengembalikan array kosong jika tidak ada transaksi yang cocok (invalid/no match)', () => {
    // Arrange
    const kataKunci = 'Beli Laptop';
    const tipeFilter = 'keluar';

    // Act
    const hasil = filterTransaksi(sampleData, kataKunci, tipeFilter);

    // Assert
    expect(hasil).toEqual([]);
  });
});