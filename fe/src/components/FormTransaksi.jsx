function FormTransaksi(props) {
  return (
    <form onSubmit={props.onTambah} style={{ marginBottom: '20px' }}>
      <h3>Tambah Transaksi Baru</h3>
      <div style={{ marginBottom: '8px' }}>
        <input
          type="text"
          placeholder="Keterangan transaksi"
          value={props.judul}
          onChange={(e) => props.setJudul(e.target.value)}
          style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
        />
      </div>
      <div style={{ marginBottom: '8px' }}>
        <input
          type="number"
          placeholder="Nominal (Rp)"
          value={props.jumlah}
          onChange={(e) => props.setJumlah(e.target.value)}
          style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
        />
      </div>
      <div style={{ marginBottom: '8px' }}>
        <select
          value={props.tipe}
          onChange={(e) => props.setTipe(e.target.value)}
          style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
        >
          <option value="masuk">Pemasukan (+)</option>
          <option value="keluar">Pengeluaran (-)</option>
        </select>
      </div>
      <div style={{ marginBottom: '8px' }}>
        <select
          value={props.kategori}
          onChange={(e) => props.setKategori(e.target.value)}
          style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
        >
          <option value="Kas/Tunai">Kas / Tunai</option>
          <option value="Bank BCA">Bank BCA</option>
          <option value="Bank Mandiri">Bank Mandiri</option>
        </select>
      </div>
      <button type="submit" style={{ width: '100%', padding: '8px' }}>Tambah Transaksi</button>
    </form>
  );
}

export default FormTransaksi;