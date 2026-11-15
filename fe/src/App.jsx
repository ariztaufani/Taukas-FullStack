import { useEffect, useState } from 'react';
import axios from 'axios';
import Header from './components/Header';
import RingkasanSaldo from './components/RingkasanSaldo';
import FormTransaksi from './components/FormTransaksi';
import DaftarTransaksi from './components/DaftarTransaksi';
import TipsKeuangan from './components/TipsKeuangan';

const API_URL = 'http://localhost:3001/transaksi';

function App() {
  const [daftarTransaksi, setDaftarTransaksi] = useState([]);

  const [judul, setJudul] = useState('');
  const [jumlah, setJumlah] = useState('');
  const [tipe, setTipe] = useState('masuk');
  const [kategori, setKategori] = useState('Kas/Tunai');

  useEffect(() => {
    ambilDataTransaksi();
  }, []);

  async function ambilDataTransaksi() {
    try {
      const response = await axios.get(API_URL);
      setDaftarTransaksi(response.data);
    } catch (error) {
      console.error('Gagal mengambil data transaksi:', error);
    }
  }

  async function handleTambah(e) {
    e.preventDefault();
    if (judul === '' || jumlah === '') return;

    try {
      const response = await axios.post(API_URL, {
        judul: judul,
        jumlah: Number(jumlah),
        tipe: tipe,
        kategori: kategori,
      });

      setDaftarTransaksi([...daftarTransaksi, response.data]);
      setJudul('');
      setJumlah('');
    } catch (error) {
      const pesan = error.response?.data?.message || 'Gagal menambah transaksi';
      alert(Array.isArray(pesan) ? pesan.join('\n') : pesan);
    }
  }

  async function handleEditJudul(id, judulBaru) {
    try {
      const response = await axios.patch(`${API_URL}/${id}`, {
        judul: judulBaru,
      });

      setDaftarTransaksi(
        daftarTransaksi.map((item) => (item.id === id ? response.data : item))
      );
      return true;
    } catch (error) {
      const pesan = error.response?.data?.message || 'Gagal mengubah keterangan transaksi';
      alert(Array.isArray(pesan) ? pesan.join('\n') : pesan);
      return false;
    }
  }

  async function handleHapus(id) {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setDaftarTransaksi(daftarTransaksi.filter((item) => item.id !== id));
    } catch (error) {
      const pesan = error.response?.data?.message || 'Gagal menghapus transaksi';
      alert(Array.isArray(pesan) ? pesan.join('\n') : pesan);
    }
  }

  let totalMasuk = 0;
  let totalKeluar = 0;

  daftarTransaksi.forEach((item) => {
    if (item.tipe === 'masuk') {
      totalMasuk += item.jumlah;
    } else {
      totalKeluar += item.jumlah;
    }
  });

  let totalSaldo = totalMasuk - totalKeluar;

  return (
    <div style={{ padding: '20px', maxWidth: '500px', margin: 'auto', fontFamily: 'sans-serif' }}>
      <Header />
      <RingkasanSaldo
        totalMasuk={totalMasuk}
        totalKeluar={totalKeluar}
        totalSaldo={totalSaldo}
      />
      <FormTransaksi
        judul={judul}
        setJudul={setJudul}
        jumlah={jumlah}
        setJumlah={setJumlah}
        tipe={tipe}
        setTipe={setTipe}
        kategori={kategori}
        setKategori={setKategori}
        onTambah={handleTambah}
      />
      <DaftarTransaksi
        daftar={daftarTransaksi}
        onEditJudul={handleEditJudul}
        onHapus={handleHapus}
      />
      <TipsKeuangan />
    </div>
  );
}

export default App;