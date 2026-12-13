import { useState } from 'react';
import api from '../lib/api';

function AiTransaksiComposer({ onParsed }) {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [infoDraf, setInfoDraf] = useState(false);

  async function handleParse(e) {
    e.preventDefault();
    if (text.trim().length < 3) {
      setError('Tuliskan minimal 3 karakter.');
      return;
    }

    setLoading(true);
    setError(null);
    setInfoDraf(false);

    try {
      const response = await api.post('/ai/parse-transaksi', { text });
      onParsed(response.data);
      setText('');
      setInfoDraf(true);
    } catch (err) {
      const pesan = err.response?.data?.message || 'Gagal memproses teks dengan AI.';
      setError(Array.isArray(pesan) ? pesan.join(', ') : pesan);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ background: '#f8fafc', border: '1px solid #cbd5e1', borderRadius: '8px', padding: '12px', marginBottom: '16px' }}>
      <form onSubmit={handleParse}>
        <label style={{ fontWeight: '600', display: 'block', marginBottom: '6px' }}>
          Isi Otomatis dengan AI (Human-in-the-Loop)
        </label>
        <input
          type="text"
          placeholder="Contoh: Beli nasi padang 22000 pakai uang jajan"
          value={text}
          onChange={(e) => setText(e.target.value)}
          disabled={loading}
        />
        {error && (
          <p style={{ color: '#dc2626', fontSize: '0.85rem', margin: '6px 0 0' }}>
            {error}
          </p>
        )}
        {infoDraf && (
          <p style={{ color: '#16a34a', fontSize: '0.85rem', margin: '6px 0 0' }}>
            Draf berhasil diisi ke form di bawah. Silakan periksa lalu klik Tambah Transaksi untuk menyimpan.
          </p>
        )}
        <button
          type="submit"
          disabled={loading}
          style={{ marginTop: '8px', width: '100%' }}
        >
          {loading ? 'Sedang menganalisis...' : 'Buat Draf dengan AI'}
        </button>
      </form>
    </div>
  );
}

export default AiTransaksiComposer;