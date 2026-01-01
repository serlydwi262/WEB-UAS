import react, { useState} from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';


const dummyBerita = [
  {
    id: 1,
    judul: "Krisis Pengungsi dan Lumpuhnya Jalan Lintas Nasional di Aceh Tamiang",
    kategori: "Bencana Alam",
    isi: "Jalan lintas nasional yang menghubungkan Aceh dan Medan terputus total. Hal ini memicu kelangkaan bahan pokok di beberapa wilayah Aceh distribusi logistik terhenti.",
    gambar:"https://jambisatu.id/sites/default/files/styles/wide/public/2025-12/IMG-20251202-WA0034.webp?itok=uYKMUcBt",
    tanggal: "13 Desember 2025",
    trending: true
  },
  {
    id: 2,
    judul: "Tragedi Kebakaran Panti Jompo di Manado",
    kategori: "Peristiwa",
    isi: "Kbakaran hebat mengakibatkan 16 lansia meninggal dunia. polisi tengah menyelidiki penyebab kebakaran sementara bantuan mulai mengalir untuk para penyintas.",
    gambar: "https://bitvonline.com/cdn/uploads/images/2025/12/_2703_Malam-Mencekam-di-Manado--16-Lansia-Tewas-dalam-Kebakaran-Panti-Jompo-Werdha-Damai.png",
    tanggal: "29 Desember 2025",
    trending: true 
  },
  {
    id: 3,
    judul: "Fenomena Konser Maroon 5 di Jakarta 2025",
    kategori: "Hiburan",
    isi: "Media sosial dihebohkan dengan laporan penipuan jastip tiket Maroon 5. Netizen saling memperingatkan untuk waspada terhadap akun penipu di penghujung tahun",
    gambar: "https://assets.pikiran-rakyat.com/crop/0x0:0x0/1200x675/photo/2024/09/09/773664021.jpg",
    tanggal: "23 Desember 2025",
    trending: false 
  }
];

function App() {
  const [activeMenu, setActiveMenu] = useState('Home');
  const [selectedBerita, setSelectedBerita] = useState(null);


  const filteredBerita = activeMenu === 'Trending'
    ? dummyBerita.filter(b => b.trending)
    : dummyBerita;
  

  const styles = {
    wrapper: {
      background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
      minHeight: '100vh',
      color: '#f8fafc',
      paddingBottom: '50px'
    },
    navLink: (name) => ({
      color: activeMenu === name ? '#38bdf8' : '#94a3b8',
      fontWeight: activeMenu === name ? 'bold' : 'normal',
      cursor: 'pointer',
      padding: '5px 15px',
      borderRadius: '8px',
      background: activeMenu === name ? 'rgba(56, 189, 248, 0.1)' : 'transparent',
      transition: '0.3s'
    }),
    card: {
      backgroundColor: 'rgba(255,255,255, 0.03)',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(255,255,255, 0.1)',
      borderRadius: '20px',
      transition: 'transform 0.3s',
    }
  };

  return (
    <div style={styles.wrapper}>
      {/* NAVBAR */}
      <nav className="navbar navbar-dark py-3 mb-4" style={{ background: 'rgba(15, 23, 42, 0.8)', backdropFilter: 'blur(10px)', borderBottom: '1px solid rgba(255,255,255,0.1)'}}>
        <div className="container">
          <span className="navbar-brand fw-bold fs-4" style={{ letterSpacing: '1px'}}>
            <span style={{ color: '#38bdf8' }}>BREAKING</span> NEW
          </span>
          <div className="d-flex gap-2">
            <div style={styles.navLink('Home')} onClick={() => {setActiveMenu('Home'); setSelectedBerita(null);}}>Home</div>
            <div style={styles.navLink('Trending')} onClick={() => {setActiveMenu('Trending'); setSelectedBerita(null);}}>Trending</div>
         </div>
        </div>
      </nav>

      <div className="container">
        {selectedBerita ? (
          /* TAMPILAN DETAIL */
          <div className="row justify-content-center">
            <div  className="col-lg-8">
              <button className="btn btn-outline-info btn-sm mb-4 rounded-pill" onClick={() => setSelectedBerita(null)}>
                ← Kembali
              </button>
              <div style={styles.card} className="overflow-hidden shadow-lg">
                <img src={selectedBerita.gambar} className="w-100" style={{ maxHeight: '400px', objectFit: 'cover' }} alt=""/>
                <div className="p-4 p-md-5">
                  <span className="badge bg-info text-dark mb-3">{selectedBerita.kategori}</span>
                  <h1 className="fw-bold mb-4">{selectedBerita.judul}</h1>
                  <p className="lh-lg text-light" style={{ opacity: 0.8 }}>{selectedBerita.isi}</p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* TAMPILAN DAFTAR */
          <>
            <div className="mb-5 text-center">
              <h2 className="fw-bold display-6">{activeMenu === 'Trending' ? '🔥 Sedang Populer' : 'Berita Utama'}</h2>
              <div className="mx-auto" style={{ width: '50px', height: '4px', background: '#38bdf8', borderRadius: '10px' }}></div>
            </div>

            <div className="row g-4">
              {filteredBerita.length > 0 ? filteredBerita.map((item) => (
                <div className="col-md-4" key={item.id}>
                  <div
                    style={styles.card}
                    className="h-100 shadow-sm"
                    onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-10px)'}
                    onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                  >
                    <img src={item.gambar} className="card-img-top" style={{ height: '200px', objectFit: 'cover', borderRadius: '20px 0 0'}} alt="..." />
                    <div className="card-body p-4">
                      <small className="text-info fw-bold text-uppercase">{item.kategori}</small>
                      <h5 className="card-title fw-bold text-white mt-2 mb-3">{item.kategori}</h5>
                      <p className="card-text text-secondary small">{item.isi.substring(0, 80)}...</p>
                      <button
                        className="btn btn-info w-100 mt-3 fw-bold rounded-pill"
                        onClick={() => setSelectedBerita(item)}
                        style={{ background: '#38bdf8', border: 'none'}}
                      >
                        Baca Detail
                      </button>
                    </div>
                  </div>
                </div>
              )) : (
                <div className="col-12 text-center text-secondary">Tidak ada berita trending saat ini.</div>
              )}
            </div>
          </>
        )}
      </div>

      <footer className="text-center mt-5 pt-5 pb-4" style={{ opacity: 0.6, fontSize: '0.8rem'}}>
        <p>© 2025 UAS Pemrograman Web | Serly Dwi Rahayu</p>
      </footer>
    </div>
  );
}

export default App;