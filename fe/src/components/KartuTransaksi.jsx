import { useState } from 'react';
import { formatRupiah } from '../utils/transaksiUtils';

function KartuTransaksi(props) {
  const [sedangEdit, setSedangEdit] = useState(false);
  const [judulBaru, setJudulBaru] = useState(props.judul);

  async function handleSimpanEdit() {
    const berhasil = await props.onEditJudul(props.id, judulBaru);
    if (berhasil) {
      setSedangEdit(false);
    }
  }

  function handleBatalEdit() {
    setJudulBaru(props.judul);
    setSedangEdit(false);
  }

  return (
    <div style={{ borderBottom: '1px solid #ccc', padding: '10px 0' }}>
      <div>
        {sedangEdit ? (
          <input
            type="text"
            value={judulBaru}
            onChange={(e) => setJudulBaru(e.target.value)}
            style={{ padding: '4px', width: '70%' }}
          />
        ) : (
          <strong>{props.judul}</strong>
        )}
        <br />
        <small>{props.tanggal} - {props.kategori}</small>
      </div>
      <div style={{ marginTop: '5px' }}>
        <span style={{ color: props.tipe === 'masuk' ? 'green' : 'red', fontWeight: 'bold' }}>
          {props.tipe === 'masuk' ? '+' : '-'} Rp {formatRupiah(props.jumlah)}
        </span>

        {sedangEdit ? (
          <>
            <button
              onClick={handleSimpanEdit}
              style={{ marginLeft: '10px' }}
            >
              Simpan
            </button>
            <button
              onClick={handleBatalEdit}
              style={{ marginLeft: '5px' }}
            >
              Batal
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => {
                setJudulBaru(props.judul);
                setSedangEdit(true);
              }}
              style={{ marginLeft: '10px' }}
            >
              Edit
            </button>
            <button
              onClick={() => props.onHapus(props.id)}
              style={{ marginLeft: '5px' }}
            >
              Hapus
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default KartuTransaksi;
