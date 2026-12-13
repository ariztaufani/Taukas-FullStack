export interface ParsedTransaksi {
  judul: string;
  jumlah: number;
  tipe: 'masuk' | 'keluar';
  kategori: string;
}