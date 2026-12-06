# TauKas (Fullstack)

Aplikasi web untuk mencatat transaksi pemasukan dan pengeluaran kas secara permanen, dibuat menggunakan React (Vite) pada bagian frontend serta NestJS, Prisma ORM, dan PostgreSQL pada bagian backend.

## Struktur Folder

- fe/ - Frontend React + Vite + Axios (port 5173)
- be/ - Backend NestJS + Prisma ORM + PostgreSQL REST API (port 3001)
- docs/screenshots/ - Dokumentasi screenshot pengujian API, database, serta tampilan desktop dan mobile

## Fitur

- Menampilkan daftar riwayat transaksi dan ringkasan total saldo dari database PostgreSQL
- Menambah transaksi pemasukan dan pengeluaran baru (POST /transaksi)
- Mengedit keterangan transaksi (PATCH /transaksi/:id)
- Menghapus transaksi (DELETE /transaksi/:id)
- Validasi input DTO (class-validator) serta penanganan error saat saldo tidak mencukupi atau ID tidak ditemukan

## Cara Menjalankan

1. Backend (NestJS + Prisma)
```bash
cd be
npm install
npx prisma migrate dev
npm run start:dev
```

2. Frontend (React)
```bash
cd fe
npm install
npm run dev
```

Setelah keduanya berjalan, buka http://localhost:5173 di browser.