-- CreateEnum
CREATE TYPE "TipeTransaksi" AS ENUM ('masuk', 'keluar');

-- CreateTable
CREATE TABLE "transaksi" (
    "id" SERIAL NOT NULL,
    "judul" TEXT NOT NULL,
    "jumlah" INTEGER NOT NULL,
    "tipe" "TipeTransaksi" NOT NULL,
    "kategori" TEXT NOT NULL,
    "tanggal" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "transaksi_pkey" PRIMARY KEY ("id")
);
