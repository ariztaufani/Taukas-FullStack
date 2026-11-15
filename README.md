# TauKas — Aplikasi Pencatat Kas & Arus Keuangan (Fullstack)

**TauKas** adalah aplikasi pencatat transaksi keuangan (pemasukan dan pengeluaran kas) berbasis web yang dibangun dengan arsitektur *fullstack* menggunakan **React (Vite)** pada sisi frontend dan **NestJS (MVC)** pada sisi backend.

## Struktur Proyek

```text
taukas-fullstack/
├── fe/                 # Frontend React + Vite + Axios (Port 5173)
├── be/                 # Backend NestJS + ValidationPipe + REST API (Port 3001)
├── docs/
│   └── screenshots/    # Dokumentasi pengujian endpoint REST Client & Fullstack
└── README.md
```

## Fitur Utama & Arsitektur Backend

- **CRUD Transaksi (In-Memory):** Mengelola data `Transaksi` (`id`, `judul`, `jumlah`, `tipe`, `kategori`, `tanggal`).
- **Validasi Input Global (`ValidationPipe`):** Menggunakan `CreateTransaksiDto` dan `UpdateTransaksiDto` dengan `class-validator`.
- **Integritas Pembukuan:** Operasi `PATCH` dibatasi hanya untuk mengubah keterangan (`judul`) transaksi agar nominal dan jenis arus kas tidak dimanipulasi.
- **Exception Handling:** Menangani error `NotFoundException` (`404` saat ID tidak ditemukan) dan `BadRequestException` (`400` saat saldo kas tidak mencukupi untuk transaksi keluar).

## Daftar Endpoint API

| Method | Endpoint | Keterangan |
| :--- | :--- | :--- |
| `GET` | `/transaksi` | Mengambil seluruh daftar transaksi |
| `GET` | `/transaksi/:id` | Mengambil detail satu transaksi berdasarkan ID |
| `POST` | `/transaksi` | Menambahkan transaksi baru |
| `PATCH` | `/transaksi/:id` | Mengubah keterangan (`judul`) transaksi |
| `DELETE` | `/transaksi/:id` | Menghapus transaksi berdasarkan ID |

## Cara Menjalankan Aplikasi

1. **Jalankan Backend (`be/`):**
   ```bash
   cd be
   npm install
   npm run start:dev
   ```
   Server backend berjalan di `http://localhost:3001`.

2. **Jalankan Frontend (`fe/`):**
   ```bash
   cd fe
   npm install
   npm run dev
   ```
   Aplikasi frontend berjalan di `http://localhost:5173`.

## Dokumentasi Pengujian

Seluruh bukti pengujian endpoint (`GET`, `POST`, `PATCH`, `DELETE`, validasi DTO, dan *error handling*) serta alur integrasi frontend-backend tersimpan di folder [`docs/screenshots/`](./docs/screenshots).


