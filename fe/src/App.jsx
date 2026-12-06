import { useEffect, useState } from 'react';
import api from './lib/api';
import Header from './components/Header';
import RingkasanSaldo from './components/RingkasanSaldo';
import FormTransaksi from './components/FormTransaksi';
import DaftarTransaksi from './components/DaftarTransaksi';
import TipsKeuangan from './components/TipsKeuangan';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [userEmail, setUserEmail] = useState(localStorage.getItem('userEmail') || '');
  const [modeRegister, setModeRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [daftarTransaksi, setDaftarTransaksi] = useState([]);
  const [judul, setJudul] = useState('');
  const [jumlah, setJumlah] = useState('');
  const [tipe, setTipe] = useState('masuk');
  const [kategori, setKategori] = useState('Kas/Tunai');

  useEffect(() => {
    if (token) {
      ambilDataTransaksi();
    }
  }, [token]);

  async function handleAuth(e) {
    e.preventDefault();
    const endpoint = modeRegister ? '/auth/register' : '/auth/login';

    try {
      const response = await api.post(endpoint, { email, password });
      localStorage.setItem('token', response.data.accessToken);
      localStorage.setItem('userEmail', response.data.user.email);
      setToken(response.data.accessToken);
      setUserEmail(response.data.user.email);
      setEmail('');
      setPassword('');
    } catch (error) {
      if (error.response?.status === 429) {
        alert('Terlalu banyak percobaan. Silakan tunggu 1 menit.');
        return;
      }
      const pesan = error.response?.data?.message || 'Autentikasi gagal';
      alert(Array.isArray(pesan) ? pesan.join('\n') : pesan);
    }
  }

  function handleLogout() {
    localStorage.removeItem('token');
    localStorage.removeItem('userEmail');
    setToken('');
    setUserEmail('');
    setDaftarTransaksi([]);
  }

  async function ambilDataTransaksi() {
    try {
      const response = await api.get('/transaksi');
      setDaftarTransaksi(response.data);
    } catch (error) {
      console.error('Gagal mengambil data transaksi:', error);
    }
  }

  async function handleTambah(e) {
    e.preventDefault();
    if (judul === '' || jumlah === '') return;

    try {
      const response = await api.post('/transaksi', {
        judul: judul,
        jumlah: Number(jumlah),
        tipe: tipe,
        kategori: kategori,
      });

      setDaftarTransaksi([response.data, ...daftarTransaksi]);
      setJudul('');
      setJumlah('');
    } catch (error) {
      const pesan = error.response?.data?.message || 'Gagal menambah transaksi';
      alert(Array.isArray(pesan) ? pesan.join('\n') : pesan);
    }
  }

  async function handleEditJudul(id, judulBaru) {
    try {
      const response = await api.patch(`/transaksi/${id}`, {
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
      await api.delete(`/transaksi/${id}`);
      setDaftarTransaksi(daftarTransaksi.filter((item) => item.id !== id));
    } catch (error) {
      const pesan = error.response?.data?.message || 'Gagal menghapus transaksi';
      alert(Array.isArray(pesan) ? pesan.join('\n') : pesan);
    }
  }

  if (!token) {
    return (
      <div style={{ padding: '20px', maxWidth: '400px', margin: '40px auto', fontFamily: 'sans-serif', border: '1px solid #ccc', borderRadius: '8px' }}>
        <Header />
        <h3>{modeRegister ? 'Daftar Akun Baru' : 'Masuk ke TauKas'}</h3>
        <form onSubmit={handleAuth}>
          <div style={{ marginBottom: '10px' }}>
            <label>Email:</label>
            <br />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="contoh@email.com"
              style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
            />
          </div>
          <div style={{ marginBottom: '15px' }}>
            <label>Password (minimal 8 karakter):</label>
            <br />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={8}
              placeholder="Masukkan password"
              style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
            />
          </div>
          <button type="submit" style={{ width: '100%', padding: '10px', cursor: 'pointer' }}>
            {modeRegister ? 'Register' : 'Login'}
          </button>
        </form>
        <p style={{ marginTop: '15px', textAlign: 'center' }}>
          {modeRegister ? 'Sudah punya akun?' : 'Belum punya akun?'}{' '}
          <button
            type="button"
            onClick={() => setModeRegister(!modeRegister)}
            style={{ background: 'none', border: 'none', color: 'blue', textDecoration: 'underline', cursor: 'pointer' }}
          >
            {modeRegister ? 'Login di sini' : 'Register di sini'}
          </button>
        </p>
      </div>
    );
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
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px', borderBottom: '1px solid #eee', paddingBottom: '8px' }}>
        <small>Login sebagai: <strong>{userEmail}</strong></small>
        <button onClick={handleLogout}>Logout</button>
      </div>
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