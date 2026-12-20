import { useCallback, useEffect, useMemo, useState } from 'react';
import api from './lib/api';
import Header from './components/Header';
import RingkasanSaldo from './components/RingkasanSaldo';
import FormTransaksi from './components/FormTransaksi';
import DaftarTransaksi from './components/DaftarTransaksi';
import TipsKeuangan from './components/TipsKeuangan';
import AiTransaksiComposer from './components/AiTransaksiComposer';
import {
  filterTransaksi,
  hitungRingkasanSaldo,
  validasiInputTransaksi,
} from './utils/transaksiUtils';

const BATAS_PER_HALAMAN = 5;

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

  const [kataKunci, setKataKunci] = useState('');
  const [tipeFilter, setTipeFilter] = useState('semua');
  const [jumlahTampil, setJumlahTampil] = useState(BATAS_PER_HALAMAN);

  const ambilDataTransaksi = useCallback(async () => {
    try {
      const response = await api.get('/transaksi');
      setDaftarTransaksi(response.data);
    } catch (error) {
      console.error('Gagal mengambil data transaksi:', error);
    }
  }, []);

  useEffect(() => {
    if (token) {
      ambilDataTransaksi();
    }
  }, [token, ambilDataTransaksi]);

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

  const handleTambah = useCallback(
    async (e) => {
      e.preventDefault();
      const cek = validasiInputTransaksi(judul, jumlah);
      if (!cek.valid) {
        alert(cek.error);
        return;
      }

      try {
        const response = await api.post('/transaksi', {
          judul: judul.trim(),
          jumlah: Number(jumlah),
          tipe,
          kategori,
        });

        setDaftarTransaksi((prev) => [response.data, ...prev]);
        setJudul('');
        setJumlah('');
      } catch (error) {
        const pesan = error.response?.data?.message || 'Gagal menambah transaksi';
        alert(Array.isArray(pesan) ? pesan.join('\n') : pesan);
      }
    },
    [judul, jumlah, tipe, kategori]
  );

  const handleAiDraft = useCallback((draft) => {
    setJudul(draft.judul || '');
    setJumlah(draft.jumlah > 0 ? String(draft.jumlah) : '');
    setTipe(draft.tipe || 'keluar');
    setKategori(draft.kategori || 'Kas/Tunai');
  }, []);

  const handleEditJudul = useCallback(async (id, judulBaru) => {
    try {
      const response = await api.patch(`/transaksi/${id}`, {
        judul: judulBaru,
      });

      setDaftarTransaksi((prev) =>
        prev.map((item) => (item.id === id ? response.data : item))
      );
      return true;
    } catch (error) {
      const pesan = error.response?.data?.message || 'Gagal mengubah keterangan transaksi';
      alert(Array.isArray(pesan) ? pesan.join('\n') : pesan);
      return false;
    }
  }, []);

  const handleHapus = useCallback(async (id) => {
    try {
      await api.delete(`/transaksi/${id}`);
      setDaftarTransaksi((prev) => prev.filter((item) => item.id !== id));
    } catch (error) {
      const pesan = error.response?.data?.message || 'Gagal menghapus transaksi';
      alert(Array.isArray(pesan) ? pesan.join('\n') : pesan);
    }
  }, []);

  const { totalMasuk, totalKeluar, totalSaldo } = useMemo(
    () => hitungRingkasanSaldo(daftarTransaksi),
    [daftarTransaksi]
  );

  const transaksiTersaring = useMemo(
    () => filterTransaksi(daftarTransaksi, kataKunci, tipeFilter),
    [daftarTransaksi, kataKunci, tipeFilter]
  );

  const transaksiTampil = useMemo(
    () => transaksiTersaring.slice(0, jumlahTampil),
    [transaksiTersaring, jumlahTampil]
  );

  if (!token) {
    return (
      <div className="auth-wrapper">
        <div className="auth-container">
          <Header />
          <h3 className="auth-title">
            {modeRegister ? 'Daftar Akun Baru' : 'Masuk ke TauKas'}
          </h3>
          <form onSubmit={handleAuth}>
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="contoh@email.com"
              />
            </div>
            <div className="form-group">
              <label>Password (minimal 8 karakter)</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={8}
                placeholder="Masukkan password"
              />
            </div>
            <button type="submit" className="btn-full">
              {modeRegister ? 'Register' : 'Login'}
            </button>
          </form>
          <p className="auth-switch">
            {modeRegister ? 'Sudah punya akun?' : 'Belum punya akun?'}{' '}
            <button
              type="button"
              onClick={() => setModeRegister(!modeRegister)}
              className="btn-link"
            >
              {modeRegister ? 'Login di sini' : 'Register di sini'}
            </button>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="page-shell">
      <nav className="navbar">
        <div className="navbar-inner">
          <div className="navbar-brand">
            <Header />
          </div>
          <div className="navbar-user">
            <span className="user-badge">{userEmail}</span>
            <button onClick={handleLogout} className="btn-logout">
              Logout
            </button>
          </div>
        </div>
      </nav>

      <main className="app-container">
        <section className="summary-section">
          <RingkasanSaldo
            totalMasuk={totalMasuk}
            totalKeluar={totalKeluar}
            totalSaldo={totalSaldo}
          />
        </section>

        <div className="dashboard-grid">
          <div className="dashboard-left">
            <section className="panel-card">
              <AiTransaksiComposer onParsed={handleAiDraft} />
              <div className="section-divider" />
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
            </section>
          </div>

          <div className="dashboard-right">
            <section className="panel-card">
              <div className="filter-bar">
                <input
                  type="text"
                  placeholder="Cari judul atau kategori..."
                  value={kataKunci}
                  onChange={(e) => {
                    setKataKunci(e.target.value);
                    setJumlahTampil(BATAS_PER_HALAMAN);
                  }}
                />
                <select
                  value={tipeFilter}
                  onChange={(e) => {
                    setTipeFilter(e.target.value);
                    setJumlahTampil(BATAS_PER_HALAMAN);
                  }}
                >
                  <option value="semua">Semua</option>
                  <option value="masuk">Pemasukan</option>
                  <option value="keluar">Pengeluaran</option>
                </select>
              </div>

              <DaftarTransaksi
                daftar={transaksiTampil}
                onEditJudul={handleEditJudul}
                onHapus={handleHapus}
              />

              {transaksiTersaring.length > jumlahTampil && (
                <button
                  type="button"
                  onClick={() => setJumlahTampil((prev) => prev + BATAS_PER_HALAMAN)}
                  className="btn-load-more"
                >
                  Muat Lebih Banyak ({transaksiTersaring.length - jumlahTampil} tersisa)
                </button>
              )}
            </section>

            <section className="panel-card">
              <TipsKeuangan />
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
