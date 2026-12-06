# TauKas (Fullstack)

Aplikasi web pencatat transaksi pemasukan dan pengeluaran kas berbasis React (Vite) pada sisi frontend serta NestJS, Prisma ORM, PostgreSQL, dan JWT Auth pada sisi backend.

## Struktur Folder

- fe/ - Frontend React + Vite + Axios + Vitest (port 5173 / preview 4173)
- be/ - Backend NestJS + Prisma ORM + PostgreSQL + JWT Auth (port 3001)
- docs/screenshots/ - Dokumentasi hasil unit test, audit performa Lighthouse, serta tampilan desktop dan mobile

## Unit Testing (Vitest - Pola Arrange-Act-Assert)

Pengujian unit diterapkan pada 3 fungsi JavaScript murni di fe/src/utils/transaksiUtils.js menggunakan Vitest (fe/src/utils/transaksiUtils.test.js):

1. hitungRingkasanSaldo(daftarTransaksi)
   - Kontrak: Menghitung total pemasukan, total pengeluaran, dan saldo akhir secara akurat untuk data valid; mengembalikan nilai 0 seluruhnya pada array kosong dan mengabaikan nominal negatif atau tidak valid.
2. validasiInputTransaksi(judul, jumlah)
   - Kontrak: Mengembalikan valid: true apabila judul tidak kosong setelah di-trim dan jumlah berupa angka positif lebih dari 0; menolak judul kosong atau spasi maupun jumlah kurang dari atau sama dengan 0 dengan pesan error.
3. filterTransaksi(daftarTransaksi, kataKunci, tipeFilter)
   - Kontrak: Menyaring riwayat transaksi secara case-insensitive berdasarkan kata kunci (judul atau kategori) dan tipe transaksi; mengembalikan seluruh data saat filter kosong dan array kosong [] bila tidak ada yang cocok.

## Audit & Optimisasi Performa (Chrome DevTools Lighthouse)

- Skor Performa Sebelum Optimisasi: 61/100
  - Rekomendasi/Temuan Teratas:
    1. Layout shift culprits (pergeseran tata letak saat elemen transaksi dirender).
    2. Minify JavaScript (potensi penghematan 3.223 KiB).
    3. Reduce unused JavaScript (potensi penghematan 528 KiB).
- Optimisasi yang Diterapkan:
  1. Memoization (useMemo dan useCallback): Menyimpan hasil perhitungan hitungRingkasanSaldo, filterTransaksi, pemotongan data tampilan, serta menjaga referensi fungsi handler CRUD agar tidak memicu komputasi dan render ulang berlebihan saat state lain berubah.
  2. Pagination (Load More / Muat Lebih Banyak): Membatasi render awal maksimal 5 item transaksi per halaman (BATAS_PER_HALAMAN = 5) untuk menjaga ukuran DOM awal tetap ringkas meskipun riwayat transaksi bertambah banyak.
  3. Production Bundle Minification: Membangun aplikasi dengan vite build sehingga ukuran aset JavaScript terkompresi dan terminifikasi.
- Skor Performa Sesudah Optimisasi: 100/100
  - Penjelasan Dampak: Beban eksekusi JavaScript pada main-thread dan ukuran payload jaringan berkurang signifikan karena bundle sudah terminifikasi, perhitungan saldo dan filter hanya dijalankan ulang saat state terkait berubah, dan pembatasan 5 item awal menjaga proses rendering DOM tetap cepat.
