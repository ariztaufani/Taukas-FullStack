import { formatRupiah } from '../utils/transaksiUtils';

function RingkasanSaldo(props) {
  return (
    <div style={{ background: '#f5f5f5', padding: '15px', borderRadius: '8px', marginBottom: '20px' }}>
      <h3 style={{ margin: '0 0 10px 0' }}>Total Saldo: Rp {formatRupiah(props.totalSaldo)}</h3>
      <p style={{ margin: 0 }}>
        Masuk: <span style={{ color: 'green', fontWeight: 'bold' }}>+Rp {formatRupiah(props.totalMasuk)}</span> |{' '}
        Keluar: <span style={{ color: 'red', fontWeight: 'bold' }}>-Rp {formatRupiah(props.totalKeluar)}</span>
      </p>
    </div>
  );
}

export default RingkasanSaldo;
