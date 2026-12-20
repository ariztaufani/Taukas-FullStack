export function hitungRingkasanSaldo(daftarTransaksi) {
  if (!Array.isArray(daftarTransaksi)) {
    return { totalMasuk: 0, totalKeluar: 0, totalSaldo: 0 };
  }

  let totalMasuk = 0;
  let totalKeluar = 0;

  daftarTransaksi.forEach((item) => {
    const nominal = Number(item?.jumlah);
    if (!Number.isFinite(nominal) || nominal <= 0) return;

    if (item.tipe === 'masuk') {
      totalMasuk += nominal;
    } else if (item.tipe === 'keluar') {
      totalKeluar += nominal;
    }
  });

  return {
    totalMasuk,
    totalKeluar,
    totalSaldo: totalMasuk - totalKeluar,
  };
}

export function validasiInputTransaksi(judul, jumlah) {
  if (typeof judul !== 'string' || judul.trim().length === 0) {
    return { valid: false, error: 'Judul transaksi tidak boleh kosong' };
  }

  const nominal = Number(jumlah);
  if (jumlah === '' || jumlah === null || !Number.isFinite(nominal) || nominal <= 0) {
    return { valid: false, error: 'Jumlah transaksi harus lebih dari 0' };
  }

  return { valid: true, error: null };
}

export function filterTransaksi(daftarTransaksi, kataKunci = '', tipeFilter = 'semua') {
  if (!Array.isArray(daftarTransaksi)) {
    return [];
  }

  const keyword = typeof kataKunci === 'string' ? kataKunci.trim().toLowerCase() : '';

  return daftarTransaksi.filter((item) => {
    const cocokTipe = tipeFilter === 'semua' || item.tipe === tipeFilter;
    const judul = (item.judul || '').toLowerCase();
    const kategori = (item.kategori || '').toLowerCase();
    const cocokKata = keyword === '' || judul.includes(keyword) || kategori.includes(keyword);

    return cocokTipe && cocokKata;
  });
}

export function formatRupiah(angka) {
  const nominal = Number(angka);
  if (!Number.isFinite(nominal)) {
    return '0';
  }
  return nominal.toLocaleString('id-ID');
}
