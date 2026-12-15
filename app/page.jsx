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
    enstruman: 'Ud, Kanun, Keman, Piyano',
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
    enstruman: 'Bağlama, Gitar, Piyano',
    aciklama: 'Anadolu ozanlık geleneğinin en bilinen eserlerinden biri. Yeni başlayanlar için sadeleştirilmiş ve orijinal bağlama düzenlemesiyle.',
  },
  {
    id: 3,
    ad: 'Kürdilihicazkâr Peşrev',
    besteci: 'Vasilaki',
    tur: 'Türk Sanat Müziği',
    makam: 'Kürdilihicazkâr',
    usul: 'Devrikebir (28/4)',
    zorluk: 'İleri',
    enstruman: 'Kemençe, Tanbur, Kanun, Ney',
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
    enstruman: 'Bağlama, Keman, Klarnet',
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
    enstruman: 'Piyano, Gitar',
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
    enstruman: 'Kanun, Ud, Keman, Piyano',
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
    enstruman: 'Bağlama, Piyano, Keman, Ney',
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
    enstruman: 'Piyano',
    aciklama: 'Mozart’ın 11 numaralı piyano sonatının meşhur final bölümü. Mehter ritimlerinden esinlenilmiştir.',
  },
];

const TURLER = ['Tümü', 'Türk Sanat Müziği', 'Türk Halk Müziği', 'Klasik Müzik'];

export default function Home() {
  const [arama, setArama] = useState('');
  const [seciliTur, setSeciliTur] = useState('Tümü');
  const [seciliNota, setSeciliNota] = useState(null);

  const filtrelenmisNotalar = NOTALAR.filter((nota) => {
    const turUyuyor = seciliTur === 'Tümü' || nota.tur === seciliTur;
    const aranan = arama.toLocaleLowerCase('tr-TR').trim();
    const aramaUyuyor =
      aranan === '' ||
      nota.ad.toLocaleLowerCase('tr-TR').includes(aranan) ||
      nota.besteci.toLocaleLowerCase('tr-TR').includes(aranan) ||
      nota.makam.toLocaleLowerCase('tr-TR').includes(aranan) ||
      nota.usul.toLocaleLowerCase('tr-TR').includes(aranan);
    return turUyuyor && aramaUyuyor;
  });

  const zorlukRengi = (zorluk) => {
    if (zorluk === 'Başlangıç') return { bg: '#dcfce7', text: '#166534' };
    if (zorluk === 'Orta') return { bg: '#fef3c7', text: '#92400e' };
    return { bg: '#fee2e2', text: '#991b1b' };
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#faf8f5', color: '#1e293b' }}>
      {/* Üst Menü */}
      <nav
        style={{
          backgroundColor: '#0f172a',
          color: '#ffffff',
          padding: '16px 24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          position: 'sticky',
          top: 0,
          zIndex: 10,
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ fontSize: '1.5rem' }}>🎼</span>
          <span style={{ fontSize: '1.25rem', fontWeight: '700', letterSpacing: '0.5px' }}>
            Nota<span style={{ color: '#d4af37' }}>Arşivi</span>
          </span>
        </div>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center', fontSize: '0.9rem' }}>
          <span style={{ color: '#cbd5e1' }}>{NOTALAR.length} Eser</span>
          <span
            style={{
              backgroundColor: 'rgba(212, 175, 55, 0.15)',
              color: '#facc15',
              border: '1px solid rgba(212, 175, 55, 0.4)',
              padding: '6px 12px',
              borderRadius: '8px',
              fontWeight: '600',
            }}
          >
            Ücretsiz Arşiv
          </span>
        </div>
      </nav>

      {/* Karşılama ve Arama Alanı */}
      <header
        style={{
          background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
          color: '#ffffff',
          padding: '50px 20px 60px',
          textAlign: 'center',
        }}
      >
        <div style={{ maxWidth: '720px', margin: '0 auto' }}>
          <h1 style={{ margin: '0 0 12px', fontSize: 'clamp(1.8rem, 4vw, 2.6rem)', fontWeight: '800' }}>
            Temiz Dizgili Türkçe Nota Arşivi
          </h1>
          <p style={{ margin: '0 0 28px', color: '#cbd5e1', fontSize: '1.05rem', lineHeight: '1.6' }}>
            Türk Sanat Müziği, Türk Halk Müziği ve Klasik eserlerin mobil uyumlu, okunaklı notalarını arayın ve inceleyin.
          </p>

          {/* Arama Kutusu */}
          <div style={{ position: 'relative', maxWidth: '580px', margin: '0 auto' }}>
            <input
              type="text"
              value={arama}
              onChange={(e) => setArama(e.target.value)}
              placeholder="Eser adı, besteci, makam veya usul ara... (Örn: Nihavend, Veysel)"
              style={{
                width: '100%',
                padding: '16px 20px',
                fontSize: '1rem',
                borderRadius: '12px',
                border: '2px solid transparent',
                outline: 'none',
                boxSizing: 'border-box',
                boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
                color: '#0f172a',
              }}
            />
            {arama && (
              <button
                onClick={() => setArama('')}
                style={{
                  position: 'absolute',
                  right: '14px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: '#e2e8f0',
                  border: 'none',
                  borderRadius: '50%',
                  width: '26px',
                  height: '26px',
                  cursor: 'pointer',
                  fontWeight: 'bold',
                  color: '#475569',
                }}
              >
                ✕
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Ana İçerik */}
      <main style={{ maxWidth: '1050px', margin: '0 auto', padding: '32px 20px 60px' }}>
        {/* Kategori Filtreleri */}
        <div
          style={{
            display: 'flex',
            gap: '10px',
            flexWrap: 'wrap',
            justifyContent: 'center',
            marginBottom: '32px',
          }}
        >
          {TURLER.map((tur) => {
            const aktif = seciliTur === tur;
            return (
              <button
                key={tur}
                onClick={() => setSeciliTur(tur)}
                style={{
                  padding: '10px 18px',
                  borderRadius: '999px',
                  border: aktif ? '1px solid #0f172a' : '1px solid #cbd5e1',
                  backgroundColor: aktif ? '#0f172a' : '#ffffff',
                  color: aktif ? '#ffffff' : '#334155',
                  fontWeight: '600',
                  fontSize: '0.9rem',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                }}
              >
                {tur}
              </button>
            );
          })}
        </div>

        {/* Sonuç Sayısı */}
        <div style={{ marginBottom: '16px', color: '#64748b', fontSize: '0.9rem' }}>
          Toplam <strong>{filtrelenmisNotalar.length}</strong> eser listeleniyor
        </div>

        {/* Nota Kartları */}
        {filtrelenmisNotalar.length === 0 ? (
          <div
            style={{
              textAlign: 'center',
              padding: '50px 20px',
              backgroundColor: '#ffffff',
              borderRadius: '16px',
              border: '1px solid #e2e8f0',
              color: '#64748b',
            }}
          >
            <p style={{ fontSize: '1.1rem', margin: '0 0 10px' }}>Aradığınız kriterde eser bulunamadı.</p>
            <button
              onClick={() => {
                setArama('');
                setSeciliTur('Tümü');
              }}
              style={{
                padding: '8px 16px',
                backgroundColor: '#0f172a',
                color: '#ffffff',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
              }}
            >
              Filtreleri Temizle
            </button>
          </div>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
              gap: '20px',
            }}
          >
            {filtrelenmisNotalar.map((nota) => {
              const renk = zorlukRengi(nota.zorluk);
              return (
                <div
                  key={nota.id}
                  onClick={() => setSeciliNota(nota)}
                  style={{
                    backgroundColor: '#ffffff',
                    borderRadius: '14px',
                    padding: '22px',
                    border: '1px solid #e2e8f0',
                    cursor: 'pointer',
                    boxShadow: '0 2px 6px rgba(15,23,42,0.04)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '14px',
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '10px' }}>
                      <span style={{ fontSize: '0.78rem', fontWeight: '700', color: '#b45309', textTransform: 'uppercase' }}>
                        {nota.tur}
                      </span>
                      <span
                        style={{
                          backgroundColor: renk.bg,
                          color: renk.text,
                          fontSize: '0.75rem',
                          fontWeight: '700',
                          padding: '3px 9px',
                          borderRadius: '999px',
                        }}
                      >
                        {nota.zorluk}
                      </span>
                    </div>

                    <h2 style={{ margin: '10px 0 4px', fontSize: '1.25rem', color: '#0f172a' }}>{nota.ad}</h2>
                    <p style={{ margin: 0, fontSize: '0.92rem', color: '#475569' }}>{nota.besteci}</p>
                  </div>

                  <div
                    style={{
                      borderTop: '1px solid #f1f5f9',
                      paddingTop: '12px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: '0.84rem',
                      color: '#64748b',
                    }}
                  >
                    <span>🎵 {nota.makam}</span>
                    <span>⏱️ {nota.usul}</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      {/* Alt Bilgi (Footer) */}
      <footer
        style={{
          borderTop: '1px solid #e2e8f0',
          padding: '24px 20px',
          textAlign: 'center',
          color: '#64748b',
          fontSize: '0.88rem',
          backgroundColor: '#ffffff',
        }}
      >
        © 2026 NotaArşivi • Tüm eserler eğitim ve arşiv amaçlıdır.
      </footer>

      {/* Eser Detay Penceresi (Modal) */}
      {seciliNota && (
        <div
          onClick={() => setSeciliNota(null)}
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(15, 23, 42, 0.65)',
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
              backgroundColor: '#ffffff',
              borderRadius: '18px',
              maxWidth: '580px',
              width: '100%',
              padding: '28px',
              boxShadow: '0 20px 50px rgba(0,0,0,0.25)',
              position: 'relative',
              maxHeight: '90vh',
              overflowY: 'auto',
            }}
          >
            <button
              onClick={() => setSeciliNota(null)}
              style={{
                position: 'absolute',
                top: '18px',
                right: '18px',
                background: '#f1f5f9',
                border: 'none',
                borderRadius: '50%',
                width: '34px',
                height: '34px',
                fontSize: '1rem',
                cursor: 'pointer',
                color: '#334155',
              }}
            >
              ✕
            </button>

            <span style={{ fontSize: '0.8rem', fontWeight: '700', color: '#b45309', textTransform: 'uppercase' }}>
              {seciliNota.tur}
            </span>
            <h2 style={{ margin: '6px 0 4px', fontSize: '1.6rem', color: '#0f172a' }}>{seciliNota.ad}</h2>
            <p style={{ margin: '0 0 20px', color: '#475569', fontSize: '1rem' }}>{seciliNota.besteci}</p>

            {/* Teknik Bilgiler */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '12px',
                backgroundColor: '#f8fafc',
                padding: '16px',
                borderRadius: '12px',
                marginBottom: '20px',
                fontSize: '0.9rem',
              }}
            >
              <div>
                <div style={{ color: '#64748b', fontSize: '0.8rem' }}>Makam / Ton</div>
                <strong>{seciliNota.makam}</strong>
              </div>
              <div>
                <div style={{ color: '#64748b', fontSize: '0.8rem' }}>Usul / Ölçü</div>
                <strong>{seciliNota.usul}</strong>
              </div>
              <div>
                <div style={{ color: '#64748b', fontSize: '0.8rem' }}>Zorluk</div>
                <strong>{seciliNota.zorluk}</strong>
              </div>
              <div>
                <div style={{ color: '#64748b', fontSize: '0.8rem' }}>Önerilen Enstrümanlar</div>
                <strong>{seciliNota.enstruman}</strong>
              </div>
            </div>

            <p style={{ color: '#334155', lineHeight: '1.6', marginBottom: '22px' }}>{seciliNota.aciklama}</p>

            {/* Nota Önizleme Alanı */}
            <div
              style={{
                border: '2px dashed #cbd5e1',
                borderRadius: '12px',
                padding: '28px 16px',
                textAlign: 'center',
                backgroundColor: '#faf8f5',
                marginBottom: '22px',
                color: '#64748b',
              }}
            >
              <div style={{ fontSize: '2rem', marginBottom: '8px' }}>📄</div>
              <div style={{ fontWeight: '600', color: '#334155' }}>PDF Nota Önizleme Alanı</div>
              <div style={{ fontSize: '0.85rem', marginTop: '4px' }}>
                Veritabanı bağlandığında yüklediğin PDF notalar doğrudan burada görüntülenecek.
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px' }}>
              <button
                onClick={() => alert('PDF indirme özelliği veritabanı aşamasında aktif olacak!')}
                style={{
                  flex: 1,
                  padding: '12px',
                  backgroundColor: '#0f172a',
                  color: '#ffffff',
                  border: 'none',
                  borderRadius: '10px',
                  fontWeight: '600',
                  cursor: 'pointer',
                }}
              >
                ⬇️ PDF İndir
              </button>
              <button
                onClick={() => window.print()}
                style={{
                  padding: '12px 18px',
                  backgroundColor: '#f1f5f9',
                  color: '#0f172a',
                  border: '1px solid #cbd5e1',
                  borderRadius: '10px',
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
