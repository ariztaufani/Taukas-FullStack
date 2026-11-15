import KartuTransaksi from './KartuTransaksi';

function DaftarTransaksi(props) {
  return (
    <div>
      <h3>Riwayat Transaksi</h3>
      {props.daftar.length === 0 ? (
        <p style={{ color: '#888', fontStyle: 'italic' }}>Belum ada data Transaksi</p>
      ) : (
        props.daftar.map((item) => (
          <KartuTransaksi
            key={item.id}
            id={item.id}
            judul={item.judul}
            jumlah={item.jumlah}
            tipe={item.tipe}
            kategori={item.kategori}
            tanggal={item.tanggal}
            onEditJudul={props.onEditJudul}
            onHapus={props.onHapus}
          />
        ))
      )}
    </div>
  );
}

export default DaftarTransaksi;