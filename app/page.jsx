'use client';

import { useState } from 'react';

const NOTALAR = [
  {
    id: 1,
    ad: 'Nihavend Longa',
    besteci: 'Kevser Hanım',
    tur: 'Türk Sanat Müziği',
    makam: 'Nihavend',
    usul: 'Nim Sofyan (2/4)',
    zorluk: 'Orta',
    sayfa: 2,
    enstrumanlar: ['Ud', 'Kanun', 'Keman', 'Piyano'],
    aciklama: 'Türk müziğinin en sevilen ve hareketli saz eserlerinden biridir. Hız ve artikülasyon çalışması için idealdir.',
  },
  {
    id: 2,
    ad: 'Uzun İnce Bir Yoldayım',
    besteci: 'Âşık Veysel',
    tur: 'Türk Halk Müziği',
    makam: 'Hüseyni',
    usul: '4/4',
    zorluk: 'Başlangıç',
    sayfa: 1,
    enstrumanlar: ['Bağlama', 'Gitar', 'Piyano'],
    aciklama: 'Anadolu ozanlık geleneğinin en bilinen eserlerinden biri. Yeni başlayanlar için sadeleştirilmiş ve orijinal düzenlemesiyle.',
  },
  {
    id: 3,
    ad: 'Kürdilihicazkâr Peşrev',
    besteci: 'Vasilaki',
    tur: 'Türk Sanat Müziği',
    makam: 'Kürdilihicazkâr',
    usul: 'Devrikebir (28/4)',
    zorluk: 'İleri',
    sayfa: 4,
    enstrumanlar: ['Kemençe', 'Tanbur', 'Kanun', 'Ney'],
    aciklama: 'Klasik Türk müziği saz repertuvarının başyapıtlarından biri. Makamın tüm geçkilerini barındırır.',
  },
  {
    id: 4,
    ad: 'Çökertme',
    besteci: 'Anonim (Muğla)',
    tur: 'Türk Halk Müziği',
    makam: 'Hüseyni',
    usul: '9/8 (Zeybek)',
    zorluk: 'Orta',
    sayfa: 2,
    enstrumanlar: ['Bağlama', 'Keman', 'Klarnet'],
    aciklama: 'Ege yöresinin en meşhur zeybeklerinden. 9/8 aksak ritim kalıbını pekiştirmek için mükemmel bir eser.',
  },
  {
    id: 5,
    ad: 'Für Elise',
    besteci: 'Ludwig van Beethoven',
    tur: 'Klasik Müzik',
    makam: 'La Minör',
    usul: '3/8',
    zorluk: 'Başlangıç',
    sayfa: 3,
    enstrumanlar: ['Piyano', 'Gitar'],
    aciklama: 'Piyano repertuvarının dünya çapında en çok tanınan eseri. Parmak numaraları eklenmiş temiz dizgi.',
  },
  {
    id: 6,
    ad: 'Hicaz Sirto',
    besteci: 'Sultan Abdülaziz',
    tur: 'Türk Sanat Müziği',
    makam: 'Hicaz',
    usul: 'Nim Sofyan (2/4)',
    zorluk: 'Orta',
    sayfa: 2,
    enstrumanlar: ['Kanun', 'Ud', 'Keman', 'Piyano'],
    aciklama: 'Neşeli ve akıcı yapısıyla konserlerin vazgeçilmez saz eserlerinden biridir.',
  },
  {
    id: 7,
    ad: 'Sarı Gelin',
    besteci: 'Anonim (Erzurum)',
    tur: 'Türk Halk Müziği',
    makam: 'Uşşak / Hüseyni',
    usul: '6/8',
    zorluk: 'Başlangıç',
    sayfa: 1,
    enstrumanlar: ['Bağlama', 'Piyano', 'Keman', 'Ney'],
    aciklama: 'Duygusal melodisi ve 6/8 akıcı ritmiyle hem solo hem koro icraları için çok tercih edilir.',
  },
  {
    id: 8,
    ad: 'Türk Marşı (Alla Turca)',
    besteci: 'W. A. Mozart',
    tur: 'Klasik Müzik',
    makam: 'La Minör / Majör',
    usul: '2/4',
    zorluk: 'İleri',
    sayfa: 4,
    enstrumanlar: ['Piyano'],
    aciklama: 'Mozart’ın 11 numaralı piyano sonatının meşhur final bölümü. Mehter ritimlerinden esinlenilmiştir.',
  },
];

const TURLER = ['Tümü', 'Türk Sanat Müziği', 'Türk Halk Müziği', 'Klasik Müzik'];
const ZORLUKLAR = ['Tümü', 'Başlangıç', 'Orta', 'İleri'];
const ENSTRUMANLAR = ['Tümü', 'Piyano', 'Bağlama', 'Keman', 'Ud', 'Kanun', 'Gitar', 'Ney'];

export default function Home() {
  const [arama, setArama] = useState('');
  const [seciliTur, setSeciliTur] = useState('Tümü');
  const [seciliZorluk, setSeciliZorluk] = useState('Tümü');
  const [seciliEnstruman, setSeciliEnstruman] = useState('Tümü');
  const [sadeceFavoriler, setSadeceFavoriler] = useState(false);
  const [favoriler, setFavoriler] = useState([1, 4]);
  const [seciliNota, setSeciliNota] = useState(null);

  const favoriDegistir = (e, id) => {
    e.stopPropagation();
    setFavoriler((onceki) =>
      onceki.includes(id) ? onceki.filter((item) => item !== id) : [...onceki, id]
    );
  };

  const filtrelenmisNotalar = NOTALAR.filter((nota) => {
    const turUyuyor = seciliTur === 'Tümü' || nota.tur === seciliTur;
    const zorlukUyuyor = seciliZorluk === 'Tümü' || nota.zorluk === seciliZorluk;
    const enstrumanUyuyor =
      seciliEnstruman === 'Tümü' || nota.enstrumanlar.includes(seciliEnstruman);
    const favoriUyuyor = !sadeceFavoriler || favoriler.includes(nota.id);

    const aranan = arama.toLocaleLowerCase('tr-TR').trim();
    const aramaUyuyor =
      aranan === '' ||
      nota.ad.toLocaleLowerCase('tr-TR').includes(aranan) ||
      nota.besteci.toLocaleLowerCase('tr-TR').includes(aranan) ||
      nota.makam.toLocaleLowerCase('tr-TR').includes(aranan) ||
      nota.usul.toLocaleLowerCase('tr-TR').includes(aranan);

    return turUyuyor && zorlukUyuyor && enstrumanUyuyor && favoriUyuyor && aramaUyuyor;
  });

  const filtreleriSifirla = () => {
    setArama('');
    setSeciliTur('Tümü');
    setSeciliZorluk('Tümü');
    setSeciliEnstruman('Tümü');
    setSadeceFavoriler(false);
  };

  const zorlukSeviyesi = (zorluk) => {
    if (zorluk === 'Başlangıç') return { bar: 1, renk: '#34d399' };
    if (zorluk === 'Orta') return { bar: 2, renk: '#fbbf24' };
    return { bar: 3, renk: '#f87171' };
  };

  return (
    <div className="studio-root">
      <style>{`
        body {
          background-color: #0b0d12 !important;
          color: #f8fafc !important;
          margin: 0;
        }
        .studio-root {
          min-height: 100vh;
          background: radial-gradient(circle at top center, #1a1d29 0%, #0b0d12 45%);
          color: #f8fafc;
          font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        }
        .studio-nav {
          position: sticky;
          top: 0;
          z-index: 20;
          background: rgba(11, 13, 18, 0.82);
          backdrop-filter: blur(14px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          padding: 14px 24px;
        }
        .nav-inner {
          max-width: 1280px;
          margin: 0 auto;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 16px;
        }
        .studio-layout {
          max-width: 1280px;
          margin: 0 auto;
          padding: 28px 20px 70px;
          display: grid;
          grid-template-columns: 250px 1fr;
          gap: 28px;
          align-items: start;
        }
        @media (max-width: 860px) {
          .studio-layout {
            grid-template-columns: 1fr;
          }
        }
        .filter-panel {
          background: #13161f;
          border: 1px solid rgba(255, 255, 255, 0.07);
          border-radius: 16px;
          padding: 20px;
          position: sticky;
          top: 84px;
        }
        @media (max-width: 860px) {
          .filter-panel {
            position: static;
          }
        }
        .filter-btn {
          width: 100%;
          text-align: left;
          padding: 9px 12px;
          border-radius: 10px;
          border: none;
          background: transparent;
          color: #94a3b8;
          font-size: 0.9rem;
          cursor: pointer;
          transition: all 0.15s ease;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .filter-btn:hover {
          background: rgba(255, 255, 255, 0.05);
          color: #f8fafc;
        }
        .filter-btn.active {
          background: rgba(245, 158, 11, 0.14);
          color: #fbbf24;
          font-weight: 600;
        }
        .nota-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(270px, 1fr));
          gap: 20px;
        }
        .nota-card {
          background: #13161f;
          border: 1px solid rgba(255, 255, 255, 0.07);
          border-radius: 16px;
          overflow: hidden;
          cursor: pointer;
          transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
          display: flex;
          flex-direction: column;
        }
        .nota-card:hover {
          transform: translateY(-4px);
          border-color: rgba(245, 158, 11, 0.45);
          box-shadow: 0 14px 30px rgba(0, 0, 0, 0.45);
        }
        .search-input {
          width: 100%;
          padding: 16px 48px 16px 20px;
          background: #13161f;
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 14px;
          color: #f8fafc;
          font-size: 1rem;
          outline: none;
          box-sizing: border-box;
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        .search-input:focus {
          border-color: #f59e0b;
          box-shadow: 0 0 0 3px rgba(245, 158, 11, 0.18);
        }
        .search-input::placeholder {
          color: #64748b;
        }
        .pill-btn {
          padding: 6px 12px;
          border-radius: 999px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          background: #1a1e29;
          color: #cbd5e1;
          font-size: 0.82rem;
          cursor: pointer;
          transition: all 0.15s;
        }
        .pill-btn:hover {
          border-color: rgba(245, 158, 11, 0.5);
          color: #fff;
        }
        .pill-btn.active {
          background: #f59e0b;
          border-color: #f59e0b;
          color: #0b0d12;
          font-weight: 700;
        }
      `}</style>

      {/* Üst Menü */}
      <nav className="studio-nav">
        <div className="nav-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #f59e0b, #b45309)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.2rem',
                color: '#0b0d12',
                fontWeight: 'bold',
              }}
            >
              𝄞
            </div>
            <div>
              <div style={{ fontSize: '1.15rem', fontWeight: '800', letterSpacing: '0.3px' }}>
                Nota<span style={{ color: '#fbbf24' }}>Stüdyo</span>
              </div>
              <div style={{ fontSize: '0.7rem', color: '#64748b', letterSpacing: '0.8px', textTransform: 'uppercase' }}>
                Dijital Nota Arşivi
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <button
              onClick={() => setSadeceFavoriler(!sadeceFavoriler)}
              style={{
                padding: '8px 14px',
                borderRadius: '10px',
                border: sadeceFavoriler ? '1px solid #f59e0b' : '1px solid rgba(255,255,255,0.1)',
                background: sadeceFavoriler ? 'rgba(245, 158, 11, 0.16)' : '#13161f',
                color: sadeceFavoriler ? '#fbbf24' : '#cbd5e1',
                fontSize: '0.88rem',
                fontWeight: '600',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <span>{sadeceFavoriler ? '♥' : '♡'}</span>
              <span>Favoriler ({favoriler.length})</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Üst Karşılama & Arama */}
      <header style={{ maxWidth: '860px', margin: '0 auto', padding: '44px 20px 12px', textAlign: 'center' }}>
        <div
          style={{
            display: 'inline-block',
            padding: '5px 12px',
            borderRadius: '999px',
            background: 'rgba(245, 158, 11, 0.12)',
            border: '1px solid rgba(245, 158, 11, 0.25)',
            color: '#fbbf24',
            fontSize: '0.78rem',
            fontWeight: '600',
            marginBottom: '16px',
          }}
        >
          PRO MÜZİSYEN ARŞİVİ • KOYU STÜDYO MODU
        </div>

        <h1
          style={{
            margin: '0 0 12px',
            fontSize: 'clamp(1.9rem, 4.5vw, 2.9rem)',
            fontWeight: '800',
            letterSpacing: '-0.5px',
            lineHeight: '1.15',
          }}
        >
          Sahne ve Çalışma İçin{' '}
          <span style={{ color: '#fbbf24' }}>Temiz Dizgili Notalar</span>
        </h1>
        <p style={{ margin: '0 0 28px', color: '#94a3b8', fontSize: '1.02rem', lineHeight: '1.6' }}>
          Göz yormayan karanlık stüdyo arayüzünde Türk Sanat Müziği, Türk Halk Müziği ve Klasik eserleri anında bulun.
        </p>

        {/* Arama Kutusu */}
        <div style={{ position: 'relative', maxWidth: '620px', margin: '0 auto 20px' }}>
          <input
            type="text"
            className="search-input"
            value={arama}
            onChange={(e) => setArama(e.target.value)}
            placeholder="Eser, besteci, makam veya usul ara... (Örn: Nihavend, 9/8, Veysel)"
          />
          {arama && (
            <button
              onClick={() => setArama('')}
              style={{
                position: 'absolute',
                right: '14px',
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'rgba(255,255,255,0.1)',
                border: 'none',
                borderRadius: '50%',
                width: '28px',
                height: '28px',
                cursor: 'pointer',
                color: '#cbd5e1',
              }}
            >
              ✕
            </button>
          )}
        </div>

        {/* Hızlı Enstrüman Kısayolları */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center' }}>
          {ENSTRUMANLAR.map((enst) => (
            <button
              key={enst}
              onClick={() => setSeciliEnstruman(enst)}
              className={`pill-btn ${seciliEnstruman === enst ? 'active' : ''}`}
            >
              {enst}
            </button>
          ))}
        </div>
      </header>

      {/* Ana İki Sütunlu Alan (Sol Filtre + Sağ Nota Vitrini) */}
      <main className="studio-layout">
        {/* Sol Filtre Paneli */}
        <aside className="filter-panel">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.8px', color: '#cbd5e1' }}>
              Filtreler
            </span>
            {(seciliTur !== 'Tümü' || seciliZorluk !== 'Tümü' || seciliEnstruman !== 'Tümü' || sadeceFavoriler || arama) && (
              <button
                onClick={filtreleriSifirla}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#fbbf24',
                  fontSize: '0.8rem',
                  cursor: 'pointer',
                  padding: 0,
                }}
              >
                Temizle
              </button>
            )}
          </div>

          <div style={{ marginBottom: '22px' }}>
            <div style={{ fontSize: '0.78rem', color: '#64748b', marginBottom: '8px', fontWeight: '600' }}>MÜZİK TÜRÜ</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              {TURLER.map((tur) => (
                <button
                  key={tur}
                  onClick={() => setSeciliTur(tur)}
                  className={`filter-btn ${seciliTur === tur ? 'active' : ''}`}
                >
                  <span>{tur}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <div style={{ fontSize: '0.78rem', color: '#64748b', marginBottom: '8px', fontWeight: '600' }}>ZORLUK SEVİYESİ</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              {ZORLUKLAR.map((z) => (
                <button
                  key={z}
                  onClick={() => setSeciliZorluk(z)}
                  className={`filter-btn ${seciliZorluk === z ? 'active' : ''}`}
                >
                  <span>{z}</span>
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Sağ Nota Kartları */}
        <section>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '18px',
              color: '#94a3b8',
              fontSize: '0.9rem',
            }}
          >
            <span>
              <strong style={{ color: '#f8fafc' }}>{filtrelenmisNotalar.length}</strong> eser listeleniyor
            </span>
            {sadeceFavoriler && <span style={{ color: '#fbbf24' }}>Sadece favoriler gösteriliyor</span>}
          </div>

          {filtrelenmisNotalar.length === 0 ? (
            <div
              style={{
                background: '#13161f',
                border: '1px solid rgba(255,255,255,0.07)',
                borderRadius: '16px',
                padding: '50px 20px',
                textAlign: 'center',
                color: '#94a3b8',
              }}
            >
              <div style={{ fontSize: '2rem', marginBottom: '10px' }}>🎼</div>
              <p style={{ margin: '0 0 16px' }}>Seçtiğiniz filtrelere uygun eser bulunamadı.</p>
              <button
                onClick={filtreleriSifirla}
                style={{
                  padding: '10px 18px',
                  background: '#f59e0b',
                  color: '#0b0d12',
                  border: 'none',
                  borderRadius: '10px',
                  fontWeight: '700',
                  cursor: 'pointer',
                }}
              >
                Tüm Eserleri Göster
              </button>
            </div>
          ) : (
            <div className="nota-grid">
              {filtrelenmisNotalar.map((nota) => {
                const fav = favoriler.includes(nota.id);
                const seviye = zorlukSeviyesi(nota.zorluk);

                return (
                  <div key={nota.id} className="nota-card" onClick={() => setSeciliNota(nota)}>
                    {/* Dijital Nota Kâğıdı Önizleme Alanı */}
                    <div
                      style={{
                        height: '126px',
                        background: 'linear-gradient(180deg, #1b202e 0%, #13161f 100%)',
                        position: 'relative',
                        padding: '14px',
                        borderBottom: '1px solid rgba(255,255,255,0.06)',
                        overflow: 'hidden',
                      }}
                    >
                      {/* Porte Çizgileri SVG */}
                      <svg
                        viewBox="0 0 300 80"
                        style={{ width: '100%', height: '100%', opacity: 0.22 }}
                        preserveAspectRatio="none"
                      >
                        <line x1="0" y1="20" x2="300" y2="20" stroke="#fbbf24" strokeWidth="1" />
                        <line x1="0" y1="30" x2="300" y2="30" stroke="#fbbf24" strokeWidth="1" />
                        <line x1="0" y1="40" x2="300" y2="40" stroke="#fbbf24" strokeWidth="1" />
                        <line x1="0" y1="50" x2="300" y2="50" stroke="#fbbf24" strokeWidth="1" />
                        <line x1="0" y1="60" x2="300" y2="60" stroke="#fbbf24" strokeWidth="1" />
                        <circle cx="70" cy="40" r="4.5" fill="#fbbf24" />
                        <line x1="74" y1="40" x2="74" y2="16" stroke="#fbbf24" strokeWidth="1.5" />
                        <circle cx="115" cy="30" r="4.5" fill="#fbbf24" />
                        <line x1="119" y1="30" x2="119" y2="55" stroke="#fbbf24" strokeWidth="1.5" />
                        <circle cx="165" cy="50" r="4.5" fill="#fbbf24" />
                        <line x1="169" y1="50" x2="169" y2="24" stroke="#fbbf24" strokeWidth="1.5" />
                        <circle cx="215" cy="35" r="4.5" fill="#fbbf24" />
                        <line x1="219" y1="35" x2="219" y2="12" stroke="#fbbf24" strokeWidth="1.5" />
                      </svg>

                      {/* Üst Etiketler */}
                      <div
                        style={{
                          position: 'absolute',
                          top: '12px',
                          left: '12px',
                          right: '12px',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                        }}
                      >
                        <span
                          style={{
                            background: 'rgba(11, 13, 18, 0.75)',
                            color: '#fbbf24',
                            fontSize: '0.72rem',
                            fontWeight: '700',
                            padding: '4px 9px',
                            borderRadius: '6px',
                            border: '1px solid rgba(251, 191, 36, 0.25)',
                          }}
                        >
                          {nota.sayfa} Sayfa PDF
                        </span>

                        <button
                          onClick={(e) => favoriDegistir(e, nota.id)}
                          title={fav ? 'Favorilerden çıkar' : 'Favorilere ekle'}
                          style={{
                            width: '32px',
                            height: '32px',
                            borderRadius: '50%',
                            border: 'none',
                            background: 'rgba(11, 13, 18, 0.75)',
                            color: fav ? '#f59e0b' : '#94a3b8',
                            fontSize: '1.05rem',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          {fav ? '♥' : '♡'}
                        </button>
                      </div>

                      {/* Sol Alt Makam Damgası */}
                      <div
                        style={{
                          position: 'absolute',
                          bottom: '10px',
                          left: '12px',
                          fontSize: '0.78rem',
                          color: '#cbd5e1',
                          fontWeight: '600',
                        }}
                      >
                        {nota.makam} • {nota.usul}
                      </div>
                    </div>

                    {/* Kart İçeriği */}
                    <div style={{ padding: '16px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '12px' }}>
                      <div>
                        <div style={{ fontSize: '0.72rem', color: '#f59e0b', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                          {nota.tur}
                        </div>
                        <h2 style={{ margin: '6px 0 4px', fontSize: '1.12rem', color: '#f8fafc', fontWeight: '700' }}>
                          {nota.ad}
                        </h2>
                        <div style={{ fontSize: '0.88rem', color: '#94a3b8' }}>{nota.besteci}</div>
                      </div>

                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '10px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                        <div style={{ fontSize: '0.78rem', color: '#64748b' }}>
                          {nota.enstrumanlar.slice(0, 2).join(', ')}
                          {nota.enstrumanlar.length > 2 ? ` +${nota.enstrumanlar.length - 2}` : ''}
                        </div>

                        {/* Zorluk Barı */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }} title={`Zorluk: ${nota.zorluk}`}>
                          {[1, 2, 3].map((n) => (
                            <span
                              key={n}
                              style={{
                                width: '8px',
                                height: '8px',
                                borderRadius: '2px',
                                background: n <= seviye.bar ? seviye.renk : 'rgba(255,255,255,0.1)',
                              }}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </main>

      {/* Alt Bilgi */}
      <footer
        style={{
          borderTop: '1px solid rgba(255,255,255,0.07)',
          padding: '26px 20px',
          textAlign: 'center',
          color: '#64748b',
          fontSize: '0.85rem',
        }}
      >
        © 2026 NotaStüdyo • Müzisyenler için modern Türkçe nota arşivi.
      </footer>

      {/* Eser Detay Penceresi */}
      {seciliNota && (
        <div
          onClick={() => setSeciliNota(null)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0, 0, 0, 0.78)',
            backdropFilter: 'blur(6px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
            zIndex: 50,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: '#13161f',
              border: '1px solid rgba(255,255,255,0.12)',
              borderRadius: '20px',
              maxWidth: '600px',
              width: '100%',
              padding: '28px',
              position: 'relative',
              maxHeight: '90vh',
              overflowY: 'auto',
              boxShadow: '0 25px 60px rgba(0,0,0,0.6)',
            }}
          >
            <button
              onClick={() => setSeciliNota(null)}
              style={{
                position: 'absolute',
                top: '18px',
                right: '18px',
                background: 'rgba(255,255,255,0.08)',
                border: 'none',
                borderRadius: '50%',
                width: '34px',
                height: '34px',
                color: '#cbd5e1',
                cursor: 'pointer',
              }}
            >
              ✕
            </button>

            <span style={{ fontSize: '0.78rem', fontWeight: '700', color: '#fbbf24', textTransform: 'uppercase' }}>
              {seciliNota.tur}
            </span>
            <h2 style={{ margin: '6px 0 4px', fontSize: '1.65rem', color: '#f8fafc' }}>{seciliNota.ad}</h2>
            <p style={{ margin: '0 0 22px', color: '#94a3b8' }}>{seciliNota.besteci}</p>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '12px',
                background: '#0b0d12',
                border: '1px solid rgba(255,255,255,0.06)',
                padding: '16px',
                borderRadius: '14px',
                marginBottom: '20px',
                fontSize: '0.9rem',
              }}
            >
              <div>
                <div style={{ color: '#64748b', fontSize: '0.78rem' }}>Makam / Ton</div>
                <strong style={{ color: '#f8fafc' }}>{seciliNota.makam}</strong>
              </div>
              <div>
                <div style={{ color: '#64748b', fontSize: '0.78rem' }}>Usul / Ölçü</div>
                <strong style={{ color: '#f8fafc' }}>{seciliNota.usul}</strong>
              </div>
              <div>
                <div style={{ color: '#64748b', fontSize: '0.78rem' }}>Zorluk</div>
                <strong style={{ color: '#f8fafc' }}>{seciliNota.zorluk}</strong>
              </div>
              <div>
                <div style={{ color: '#64748b', fontSize: '0.78rem' }}>Enstrümanlar</div>
                <strong style={{ color: '#f8fafc' }}>{seciliNota.enstrumanlar.join(', ')}</strong>
              </div>
            </div>

            <p style={{ color: '#cbd5e1', lineHeight: '1.65', marginBottom: '22px', fontSize: '0.95rem' }}>
              {seciliNota.aciklama}
            </p>

            <div
              style={{
                border: '1px dashed rgba(245, 158, 11, 0.35)',
                borderRadius: '14px',
                padding: '28px 16px',
                textAlign: 'center',
                background: 'rgba(245, 158, 11, 0.04)',
                marginBottom: '22px',
              }}
            >
              <div style={{ fontSize: '1.8rem', marginBottom: '6px' }}>📄</div>
              <div style={{ fontWeight: '600', color: '#f8fafc' }}>
                {seciliNota.sayfa} Sayfalık PDF Önizleme Alanı
              </div>
              <div style={{ fontSize: '0.84rem', color: '#94a3b8', marginTop: '4px' }}>
                Veritabanını bağladığımızda yüklediğin gerçek PDF notalar burada açılacak.
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px' }}>
              <button
                onClick={() => alert('PDF indirme özelliği veritabanı aşamasında aktif olacak!')}
                style={{
                  flex: 1,
                  padding: '13px',
                  background: '#f59e0b',
                  color: '#0b0d12',
                  border: 'none',
                  borderRadius: '12px',
                  fontWeight: '700',
                  fontSize: '0.95rem',
                  cursor: 'pointer',
                }}
              >
                ⬇️ PDF İndir
              </button>
              <button
                onClick={() => window.print()}
                style={{
                  padding: '13px 18px',
                  background: '#1a1e29',
                  color: '#f8fafc',
                  border: '1px solid rgba(255,255,255,0.12)',
                  borderRadius: '12px',
                  fontWeight: '600',
                  cursor: 'pointer',
                }}
              >
                🖨️ Yazdır
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
