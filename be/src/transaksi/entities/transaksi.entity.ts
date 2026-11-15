export type TipeTransaksi = 'masuk' | 'keluar';

export class Transaksi {
  id: number;
  judul: string;
  jumlah: number;
  tipe: TipeTransaksi;
  kategori: string;
  tanggal: string;
}