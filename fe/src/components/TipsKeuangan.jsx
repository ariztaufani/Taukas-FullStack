import { useState, useEffect } from 'react';
import axios from 'axios';

function TipsKeuangan() {
  const [tips, setTips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  async function ambilDataTips() {
    try {
      setLoading(true);
      setError(null);
      const response = await axios.get('https://jsonplaceholder.typicode.com/posts?_limit=3');
      setTips(response.data);
    } catch (err) {
      setError('Gagal memuat data dari server. Periksa koneksi internet Anda.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    ambilDataTips();
  }, []);

  return (
    <div style={{ marginTop: '25px', borderTop: '2px dashed #ccc', paddingTop: '15px' }}>
      <h3 style={{ margin: '0 0 10px 0', fontSize: '18px' }}>Tips Keuangan</h3>

      {loading && (
        <p style={{ color: '#0d6efd', fontWeight: 'bold' }}>Sedang memuat data...</p>
      )}

      {error && (
        <div style={{ background: '#f8d7da', color: '#842029', padding: '10px', borderRadius: '5px' }}>
          <p style={{ margin: '0 0 8px 0' }}>{error}</p>
          <button
            onClick={ambilDataTips}
            style={{ padding: '6px 12px', background: '#dc3545', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
          >
            Coba Lagi
          </button>
        </div>
      )}

      {!loading && !error && (
        <div>
          {tips.map((item) => (
            <div
              key={item.id}
              style={{ background: '#f9f9f9', border: '1px solid #e0e0e0', padding: '10px', borderRadius: '6px', marginBottom: '8px' }}
            >
              <strong style={{ textTransform: 'capitalize', display: 'block', marginBottom: '4px' }}>
                {item.id}. {item.title}
              </strong>
              <p style={{ color: '#555', margin: 0, fontSize: '13px' }}>
                {item.body.slice(0, 90)}...
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default TipsKeuangan;