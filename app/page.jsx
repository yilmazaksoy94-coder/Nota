'use client';

import { useState, useRef, useEffect } from 'react';

const NOTALAR = [
  {
    id: 1,
    ad: 'Nihavend Longa',
    besteci: 'Kevser Hanım',
    tur: 'Türk Sanat Müziği',
    makam: 'Nihavend',
    usul: 'Nim Sofyan (2/4)',
    bpm: 132,
    zorluk: 'Orta',
    sayfa: 2,
    enstrumanlar: ['Ud', 'Kanun', 'Keman', 'Piyano'],
    melodi: [392, 440, 466.16, 523.25, 587.33, 523.25, 466.16, 440],
    aciklama: 'Türk müziğinin en sevilen ve hareketli saz eserlerinden biridir. Hız, çeviklik ve artikülasyon çalışması için idealdir.',
  },
  {
    id: 2,
    ad: 'Uzun İnce Bir Yoldayım',
    besteci: 'Âşık Veysel',
    tur: 'Türk Halk Müziği',
    makam: 'Hüseyni',
    usul: '4/4',
    bpm: 96,
    zorluk: 'Başlangıç',
    sayfa: 1,
    enstrumanlar: ['Bağlama', 'Gitar', 'Piyano'],
    melodi: [440, 493.88, 523.25, 493.88, 440, 392, 329.63, 440],
    aciklama: 'Anadolu ozanlık geleneğinin en bilinen eserlerinden biri. Yeni başlayanlar için sadeleştirilmiş ve orijinal düzenlemesiyle.',
  },
  {
    id: 3,
    ad: 'Kürdilihicazkâr Peşrev',
    besteci: 'Vasilaki',
    tur: 'Türk Sanat Müziği',
    makam: 'Kürdilihicazkâr',
    usul: 'Devrikebir (28/4)',
    bpm: 84,
    zorluk: 'İleri',
    sayfa: 4,
    enstrumanlar: ['Kemençe', 'Tanbur', 'Kanun', 'Ney'],
    melodi: [392, 415.3, 466.16, 523.25, 587.33, 523.25, 466.16, 392],
    aciklama: 'Klasik Türk müziği saz repertuvarının başyapıtlarından biri. Makamın tüm geçkilerini barındırır.',
  },
  {
    id: 4,
    ad: 'Çökertme',
    besteci: 'Anonim (Muğla)',
    tur: 'Türk Halk Müziği',
    makam: 'Hüseyni',
    usul: '9/8 (Zeybek)',
    bpm: 76,
    zorluk: 'Orta',
    sayfa: 2,
    enstrumanlar: ['Bağlama', 'Keman', 'Klarnet'],
    melodi: [587.33, 523.25, 493.88, 440, 523.25, 493.88, 440, 392],
    aciklama: 'Ege yöresinin en meşhur zeybeklerinden. 9/8 aksak ritim kalıbını pekiştirmek için mükemmel bir eser.',
  },
  {
    id: 5,
    ad: 'Für Elise',
    besteci: 'Ludwig van Beethoven',
    tur: 'Klasik Müzik',
    makam: 'La Minör',
    usul: '3/8',
    bpm: 112,
    zorluk: 'Başlangıç',
    sayfa: 3,
    enstrumanlar: ['Piyano', 'Gitar'],
    melodi: [659.25, 622.25, 659.25, 622.25, 659.25, 493.88, 587.33, 523.25],
    aciklama: 'Piyano repertuvarının dünya çapında en çok tanınan eseri. Parmak numaraları eklenmiş temiz dizgi.',
  },
  {
    id: 6,
    ad: 'Hicaz Sirto',
    besteci: 'Sultan Abdülaziz',
    tur: 'Türk Sanat Müziği',
    makam: 'Hicaz',
    usul: 'Nim Sofyan (2/4)',
    bpm: 126,
    zorluk: 'Orta',
    sayfa: 2,
    enstrumanlar: ['Kanun', 'Ud', 'Keman', 'Piyano'],
    melodi: [440, 466.16, 554.37, 587.33, 659.25, 587.33, 554.37, 466.16],
    aciklama: 'Neşeli ve akıcı yapısıyla konserlerin vazgeçilmez saz eserlerinden biridir.',
  },
];

const TURLER = ['Tümü', 'Türk Sanat Müziği', 'Türk Halk Müziği', 'Klasik Müzik'];
const ZORLUKLAR = ['Tümü', 'Başlangıç', 'Orta', 'İleri'];

const SUZULEN_SEMBOLLER = [
  { char: '𝄞', left: '8%', top: '18%', delay: '0s', duration: '9s', size: '3.2rem' },
  { char: '♪', left: '22%', top: '65%', delay: '1.5s', duration: '11s', size: '2rem' },
  { char: '♫', left: '78%', top: '22%', delay: '0.8s', duration: '10s', size: '2.6rem' },
  { char: '♯', left: '88%', top: '58%', delay: '2.2s', duration: '12s', size: '2.2rem' },
  { char: '♭', left: '14%', top: '42%', delay: '3s', duration: '13s', size: '2rem' },
  { char: '𝄢', left: '68%', top: '72%', delay: '1s', duration: '11s', size: '2.5rem' },
];

const EKOLAYZER_BARLARI = [0.4, 0.85, 0.6, 1, 0.7, 0.9, 0.5, 0.95, 0.65, 0.8, 0.45, 0.75];

export default function Home() {
  const [arama, setArama] = useState('');
  const [seciliTur, setSeciliTur] = useState('Tümü');
  const [seciliZorluk, setSeciliZorluk] = useState('Tümü');
  const [sadeceFavoriler, setSadeceFavoriler] = useState(false);
  const [favoriler, setFavoriler] = useState([1, 4]);
  const [seciliNota, setSeciliNota] = useState(null);
  const [calanNota, setCalanNota] = useState(null);
  const [metronomAktif, setMetronomAktif] = useState(false);
  const [aktifVurus, setAktifVurus] = useState(0);

  const audioCtxRef = useRef(null);
  const timerRef = useRef(null);

  const sesContextAl = () => {
    if (!audioCtxRef.current && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      audioCtxRef.current = new AudioCtx();
    }
    if (audioCtxRef.current && audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume();
    }
    return audioCtxRef.current;
  };

  const sesiDurdur = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setCalanNota(null);
    setMetronomAktif(false);
    setAktifVurus(0);
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const melodiCal = (e, nota) => {
    if (e) e.stopPropagation();

    if (calanNota && calanNota.id === nota.id) {
      sesiDurdur();
      return;
    }

    sesiDurdur();
    const ctx = sesContextAl();
    if (!ctx) return;

    setCalanNota(nota);
    let adim = 0;

    const notaCal = () => {
      const freq = nota.melodi[adim % nota.melodi.length];
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);

      gain.gain.setValueAtTime(0.001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.18, ctx.currentTime + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.34);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.35);

      setAktifVurus((adim % 4) + 1);
      adim++;
    };

    notaCal();
    const aralikMs = Math.max(240, Math.round((60 / nota.bpm) * 500));
    timerRef.current = setInterval(notaCal, aralikMs);
  };

  const favoriDegistir = (e, id) => {
    e.stopPropagation();
    setFavoriler((onceki) =>
      onceki.includes(id) ? onceki.filter((item) => item !== id) : [...onceki, id]
    );
  };

  const filtrelenmisNotalar = NOTALAR.filter((nota) => {
    const turUyuyor = seciliTur === 'Tümü' || nota.tur === seciliTur;
    const zorlukUyuyor = seciliZorluk === 'Tümü' || nota.zorluk === seciliZorluk;
    const favoriUyuyor = !sadeceFavoriler || favoriler.includes(nota.id);

    const aranan = arama.toLocaleLowerCase('tr-TR').trim();
    const aramaUyuyor =
      aranan === '' ||
      nota.ad.toLocaleLowerCase('tr-TR').includes(aranan) ||
      nota.besteci.toLocaleLowerCase('tr-TR').includes(aranan) ||
      nota.makam.toLocaleLowerCase('tr-TR').includes(aranan) ||
      nota.usul.toLocaleLowerCase('tr-TR').includes(aranan);

    return turUyuyor && zorlukUyuyor && favoriUyuyor && aramaUyuyor;
  });

  const vitrinEseri = NOTALAR[0];

  return (
    <div className="motion-studio">
      <style>{`
        body {
          background-color: #07090e !important;
          color: #f8fafc !important;
          margin: 0;
          overflow-x: hidden;
        }
        .motion-studio {
          min-height: 100vh;
          position: relative;
          overflow-x: hidden;
          background: #07090e;
          font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          padding-bottom: 90px;
        }

        /* Hareketli Aurora Işıkları */
        .aurora-bg {
          position: fixed;
          inset: 0;
          pointer-events: none;
          z-index: 0;
          overflow: hidden;
        }
        .orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(90px);
          opacity: 0.28;
          animation: floatOrb 16s ease-in-out infinite alternate;
        }
        .orb-1 {
          width: 460px;
          height: 460px;
          background: radial-gradient(circle, #f59e0b, transparent 70%);
          top: -120px;
          left: -100px;
        }
        .orb-2 {
          width: 520px;
          height: 520px;
          background: radial-gradient(circle, #6366f1, transparent 70%);
          top: 15%;
          right: -160px;
          animation-delay: -5s;
          animation-duration: 20s;
        }
        .orb-3 {
          width: 420px;
          height: 420px;
          background: radial-gradient(circle, #d97706, transparent 70%);
          bottom: -140px;
          left: 30%;
          opacity: 0.16;
          animation-delay: -9s;
          animation-duration: 22s;
        }

        @keyframes floatOrb {
          0% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(45px, 35px) scale(1.12); }
          100% { transform: translate(-30px, 60px) scale(0.95); }
        }

        /* Süzülen Müzik Sembolleri */
        .floating-symbol {
          position: absolute;
          color: rgba(251, 191, 36, 0.12);
          pointer-events: none;
          user-select: none;
          animation: driftSymbol var(--dur, 10s) ease-in-out infinite alternate;
        }
        @keyframes driftSymbol {
          0% { transform: translateY(0px) rotate(-6deg); opacity: 0.08; }
          50% { opacity: 0.22; }
          100% { transform: translateY(-28px) rotate(10deg); opacity: 0.1; }
        }

        /* Üst Cam Menü */
        .glass-nav {
          position: sticky;
          top: 0;
          z-index: 30;
          background: rgba(7, 9, 14, 0.72);
          backdrop-filter: blur(18px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          padding: 14px 24px;
        }

        /* Giriş Animasyonları */
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-up {
          animation: fadeUp 0.65s cubic-bezier(0.16, 1, 0.3, 1) both;
        }

        /* Işık Geçişli (Shimmer) Kartlar */
        .glow-card {
          position: relative;
          background: rgba(18, 22, 33, 0.78);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 18px;
          overflow: hidden;
          cursor: pointer;
          transition: transform 0.32s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.3s, box-shadow 0.3s;
          animation: fadeUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) both;
        }
        .glow-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: -120%;
          width: 60%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(251, 191, 36, 0.09), transparent);
          transform: skewX(-20deg);
          transition: left 0.7s ease;
          pointer-events: none;
        }
        .glow-card:hover::before {
          left: 140%;
        }
        .glow-card:hover {
          transform: translateY(-7px) scale(1.015);
          border-color: rgba(251, 191, 36, 0.45);
          box-shadow: 0 20px 45px rgba(0, 0, 0, 0.55), 0 0 28px rgba(245, 158, 11, 0.14);
        }

        /* Ekolayzer Bar Animasyonu */
        @keyframes eqBounce {
          0%, 100% { transform: scaleY(0.25); }
          50% { transform: scaleY(1); }
        }
        .eq-bar {
          width: 4px;
          border-radius: 4px;
          background: linear-gradient(180deg, #fde68a, #f59e0b);
          transform-origin: bottom;
          transition: height 0.2s;
        }
        .eq-bar.playing {
          animation: eqBounce 0.65s ease-in-out infinite;
        }

        /* Nabız (Pulse) Butonu */
        @keyframes pulseRing {
          0% { box-shadow: 0 0 0 0 rgba(245, 158, 11, 0.55); }
          70% { box-shadow: 0 0 0 14px rgba(245, 158, 11, 0); }
          100% { box-shadow: 0 0 0 0 rgba(245, 158, 11, 0); }
        }
        .pulse-play {
          animation: pulseRing 2s infinite;
        }

        /* Arama Kutusu */
        .studio-search {
          width: 100%;
          padding: 17px 52px 17px 22px;
          background: rgba(18, 22, 33, 0.85);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 16px;
          color: #fff;
          font-size: 1rem;
          outline: none;
          box-sizing: border-box;
          transition: all 0.25s ease;
        }
        .studio-search:focus {
          border-color: #fbbf24;
          box-shadow: 0 0 0 4px rgba(245, 158, 11, 0.16), 0 12px 30px rgba(0, 0, 0, 0.4);
        }

        /* Vitrin Grid */
        .hero-featured {
          display: grid;
          grid-template-columns: 1.3fr 1fr;
          gap: 24px;
          align-items: center;
          background: linear-gradient(135deg, rgba(24, 29, 44, 0.9), rgba(14, 17, 26, 0.95));
          border: 1px solid rgba(251, 191, 36, 0.22);
          border-radius: 22px;
          padding: 28px;
          margin-bottom: 34px;
          position: relative;
          overflow: hidden;
          box-shadow: 0 20px 50px rgba(0,0,0,0.45);
        }
        @media (max-width: 760px) {
          .hero-featured {
            grid-template-columns: 1fr;
          }
        }

        .cards-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
          gap: 22px;
        }

        /* Modal Giriş */
        @keyframes modalPop {
          from { opacity: 0; transform: scale(0.92) translateY(16px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
        .modal-box {
          animation: modalPop 0.3s cubic-bezier(0.16, 1, 0.3, 1) both;
        }
      `}</style>

      {/* Hareketli Arka Plan Işıkları */}
      <div className="aurora-bg">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
      </div>

      {/* Üst Menü */}
      <nav className="glass-nav">
        <div style={{ maxWidth: '1220px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '11px',
                background: 'linear-gradient(135deg, #fbbf24, #d97706)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#07090e',
                fontSize: '1.35rem',
                fontWeight: '900',
                boxShadow: '0 0 20px rgba(245, 158, 11, 0.35)',
              }}
            >
              𝄞
            </div>
            <div>
              <div style={{ fontSize: '1.15rem', fontWeight: '800', letterSpacing: '0.3px' }}>
                Nota<span style={{ color: '#fbbf24' }}>Stüdyo</span>
              </div>
              <div style={{ fontSize: '0.68rem', color: '#94a3b8', letterSpacing: '1.2px', textTransform: 'uppercase' }}>
                İnteraktif Arşiv
              </div>
            </div>
          </div>

          <button
            onClick={() => setSadeceFavoriler(!sadeceFavoriler)}
            style={{
              padding: '9px 16px',
              borderRadius: '12px',
              border: sadeceFavoriler ? '1px solid #fbbf24' : '1px solid rgba(255,255,255,0.12)',
              background: sadeceFavoriler ? 'rgba(245, 158, 11, 0.16)' : 'rgba(255,255,255,0.04)',
              color: sadeceFavoriler ? '#fbbf24' : '#e2e8f0',
              fontWeight: '600',
              fontSize: '0.88rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              transition: 'all 0.2s',
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill={sadeceFavoriler ? '#fbbf24' : 'none'} stroke="currentColor" strokeWidth="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
            Favoriler ({favoriler.length})
          </button>
        </div>
      </nav>

      {/* Hero Bölümü */}
      <header style={{ position: 'relative', zIndex: 1, maxWidth: '1050px', margin: '0 auto', padding: '56px 20px 30px', textAlign: 'center' }}>
        {SUZULEN_SEMBOLLER.map((s, idx) => (
          <span
            key={idx}
            className="floating-symbol"
            style={{
              left: s.left,
              top: s.top,
              fontSize: s.size,
              animationDelay: s.delay,
              '--dur': s.duration,
            }}
          >
            {s.char}
          </span>
        ))}

        <div
          className="animate-fade-up"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '6px 14px',
            borderRadius: '999px',
            background: 'rgba(251, 191, 36, 0.1)',
            border: '1px solid rgba(251, 191, 36, 0.28)',
            color: '#fbbf24',
            fontSize: '0.78rem',
            fontWeight: '700',
            letterSpacing: '0.8px',
            marginBottom: '18px',
          }}
        >
          <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#fbbf24', boxShadow: '0 0 10px #fbbf24' }} />
          CANLI SES ÖNİZLEMELİ NOTA PLATFORMU
        </div>

        <h1
          className="animate-fade-up"
          style={{
            margin: '0 0 16px',
            fontSize: 'clamp(2.1rem, 5vw, 3.5rem)',
            fontWeight: '900',
            lineHeight: '1.12',
            letterSpacing: '-1px',
            animationDelay: '0.08s',
          }}
        >
          Notaları Sadece Okuma,{' '}
          <span
            style={{
              background: 'linear-gradient(90deg, #fde68a, #f59e0b, #fbbf24)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Stüdyoda Hisset
          </span>
        </h1>

        <p
          className="animate-fade-up"
          style={{
            margin: '0 auto 30px',
            maxWidth: '640px',
            color: '#94a3b8',
            fontSize: '1.05rem',
            lineHeight: '1.65',
            animationDelay: '0.16s',
          }}
        >
          Her eseri tek tıkla ön dinle, makam ve usulüne göre filtrele, temiz dizgili PDF arşiviyle sahneye hazırlan.
        </p>

        {/* Arama Kutusu */}
        <div className="animate-fade-up" style={{ position: 'relative', maxWidth: '620px', margin: '0 auto', animationDelay: '0.24s' }}>
          <input
            type="text"
            className="studio-search"
            value={arama}
            onChange={(e) => setArama(e.target.value)}
            placeholder="Eser, besteci, makam veya usul ara... (Örn: Nihavend, 9/8)"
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
                color: '#e2e8f0',
                cursor: 'pointer',
              }}
            >
              ✕
            </button>
          )}
        </div>
      </header>

      {/* Ana İçerik */}
      <main style={{ position: 'relative', zIndex: 1, maxWidth: '1220px', margin: '0 auto', padding: '16px 20px' }}>
        {/* Haftanın Öne Çıkan Eseri Vitrini */}
        <section className="hero-featured animate-fade-up" style={{ animationDelay: '0.28s' }}>
          <div>
            <div style={{ fontSize: '0.75rem', fontWeight: '800', color: '#fbbf24', letterSpacing: '1.2px', textTransform: 'uppercase', marginBottom: '8px' }}>
              HAFTANIN ÖNE ÇIKAN ESERİ
            </div>
            <h2 style={{ margin: '0 0 6px', fontSize: 'clamp(1.5rem, 3vw, 2.1rem)', fontWeight: '800' }}>
              {vitrinEseri.ad}
            </h2>
            <p style={{ margin: '0 0 18px', color: '#94a3b8', fontSize: '0.96rem', lineHeight: '1.6' }}>
              {vitrinEseri.besteci} • {vitrinEseri.makam} • {vitrinEseri.usul}
            </p>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <button
                onClick={(e) => melodiCal(e, vitrinEseri)}
                className="pulse-play"
                style={{
                  padding: '12px 22px',
                  borderRadius: '12px',
                  border: 'none',
                  background: 'linear-gradient(135deg, #fbbf24, #d97706)',
                  color: '#07090e',
                  fontWeight: '800',
                  fontSize: '0.92rem',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                {calanNota?.id === vitrinEseri.id ? '■ Önizlemeyi Durdur' : '▶ Melodiyi Önizle'}
              </button>
              <button
                onClick={() => setSeciliNota(vitrinEseri)}
                style={{
                  padding: '12px 20px',
                  borderRadius: '12px',
                  border: '1px solid rgba(255,255,255,0.16)',
                  background: 'rgba(255,255,255,0.04)',
                  color: '#f8fafc',
                  fontWeight: '600',
                  fontSize: '0.92rem',
                  cursor: 'pointer',
                }}
              >
                Notayı İncele
              </button>
            </div>
          </div>

          {/* Canlı Ekolayzer Görseli */}
          <div
            style={{
              height: '130px',
              background: 'rgba(7, 9, 14, 0.65)',
              border: '1px solid rgba(255,255,255,0.07)',
              borderRadius: '16px',
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'center',
              gap: '8px',
              padding: '20px',
            }}
          >
            {EKOLAYZER_BARLARI.map((h, i) => (
              <div
                key={i}
                className={`eq-bar ${calanNota ? 'playing' : ''}`}
                style={{
                  height: `${Math.round(h * 82)}px`,
                  animationDelay: `${i * 0.08}s`,
                  opacity: calanNota ? 1 : 0.35,
                }}
              />
            ))}
          </div>
        </section>

        {/* Yatay Filtre Şeridi */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '12px',
            marginBottom: '26px',
          }}
        >
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {TURLER.map((tur) => {
              const aktif = seciliTur === tur;
              return (
                <button
                  key={tur}
                  onClick={() => setSeciliTur(tur)}
                  style={{
                    padding: '9px 16px',
                    borderRadius: '999px',
                    border: aktif ? '1px solid #fbbf24' : '1px solid rgba(255,255,255,0.1)',
                    background: aktif ? 'rgba(251, 191, 36, 0.16)' : 'rgba(18, 22, 33, 0.7)',
                    color: aktif ? '#fbbf24' : '#cbd5e1',
                    fontWeight: aktif ? '700' : '500',
                    fontSize: '0.86rem',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                  }}
                >
                  {tur}
                </button>
              );
            })}
          </div>

          <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
            {ZORLUKLAR.map((z) => {
              const aktif = seciliZorluk === z;
              return (
                <button
                  key={z}
                  onClick={() => setSeciliZorluk(z)}
                  style={{
                    padding: '7px 12px',
                    borderRadius: '10px',
                    border: 'none',
                    background: aktif ? '#f59e0b' : 'rgba(255,255,255,0.05)',
                    color: aktif ? '#07090e' : '#94a3b8',
                    fontWeight: aktif ? '700' : '500',
                    fontSize: '0.8rem',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                  }}
                >
                  {z}
                </button>
              );
            })}
          </div>
        </div>

        {/* Nota Kartları */}
        <div className="cards-grid">
          {filtrelenmisNotalar.map((nota, index) => {
            const fav = favoriler.includes(nota.id);
            const suAnCaliyor = calanNota?.id === nota.id;

            return (
              <div
                key={nota.id}
                className="glow-card"
                onClick={() => setSeciliNota(nota)}
                style={{ animationDelay: `${index * 0.07}s` }}
              >
                {/* Kart Üst Görsel Alanı */}
                <div
                  style={{
                    height: '132px',
                    background: suAnCaliyor
                      ? 'linear-gradient(135deg, rgba(245,158,11,0.22), rgba(18,22,33,0.95))'
                      : 'linear-gradient(180deg, rgba(30,36,54,0.85), rgba(18,22,33,0.95))',
                    position: 'relative',
                    padding: '14px',
                    borderBottom: '1px solid rgba(255,255,255,0.06)',
                  }}
                >
                  {/* Vektör Porte */}
                  <svg viewBox="0 0 300 80" style={{ width: '100%', height: '100%', opacity: suAnCaliyor ? 0.55 : 0.22 }} preserveAspectRatio="none">
                    <line x1="0" y1="20" x2="300" y2="20" stroke="#fbbf24" strokeWidth="1" />
                    <line x1="0" y1="30" x2="300" y2="30" stroke="#fbbf24" strokeWidth="1" />
                    <line x1="0" y1="40" x2="300" y2="40" stroke="#fbbf24" strokeWidth="1" />
                    <line x1="0" y1="50" x2="300" y2="50" stroke="#fbbf24" strokeWidth="1" />
                    <line x1="0" y1="60" x2="300" y2="60" stroke="#fbbf24" strokeWidth="1" />
                    <path d="M0,45 Q75,15 150,42 T300,35" fill="none" stroke="#fbbf24" strokeWidth="2" opacity="0.6" />
                  </svg>

                  {/* Üst Butonlar */}
                  <div style={{ position: 'absolute', top: '12px', left: '12px', right: '12px', display: 'flex', justifyContent: 'space-between' }}>
                    <span
                      style={{
                        background: 'rgba(7,9,14,0.75)',
                        color: '#fbbf24',
                        padding: '4px 10px',
                        borderRadius: '8px',
                        fontSize: '0.73rem',
                        fontWeight: '700',
                        border: '1px solid rgba(251,191,36,0.25)',
                      }}
                    >
                      {nota.sayfa} Sayfa PDF
                    </span>

                    <button
                      onClick={(e) => favoriDegistir(e, nota.id)}
                      style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '50%',
                        border: 'none',
                        background: 'rgba(7,9,14,0.75)',
                        color: fav ? '#fbbf24' : '#94a3b8',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill={fav ? '#fbbf24' : 'none'} stroke="currentColor" strokeWidth="2">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                      </svg>
                    </button>
                  </div>

                  {/* Sağ Alt Hızlı Dinle Butonu */}
                  <button
                    onClick={(e) => melodiCal(e, nota)}
                    title={suAnCaliyor ? 'Durdur' : 'Melodiyi Önizle'}
                    style={{
                      position: 'absolute',
                      bottom: '12px',
                      right: '12px',
                      width: '38px',
                      height: '38px',
                      borderRadius: '50%',
                      border: 'none',
                      background: suAnCaliyor ? '#ef4444' : '#fbbf24',
                      color: '#07090e',
                      fontWeight: '900',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: '0 6px 18px rgba(0,0,0,0.45)',
                    }}
                  >
                    {suAnCaliyor ? '■' : '▶'}
                  </button>

                  <div style={{ position: 'absolute', bottom: '12px', left: '12px', fontSize: '0.78rem', color: '#cbd5e1', fontWeight: '600' }}>
                    {nota.makam} • {nota.usul}
                  </div>
                </div>

                {/* Kart Alt Bilgileri */}
                <div style={{ padding: '18px' }}>
                  <div style={{ fontSize: '0.72rem', color: '#f59e0b', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.6px' }}>
                    {nota.tur}
                  </div>
                  <h3 style={{ margin: '6px 0 4px', fontSize: '1.16rem', fontWeight: '700', color: '#f8fafc' }}>
                    {nota.ad}
                  </h3>
                  <div style={{ fontSize: '0.88rem', color: '#94a3b8', marginBottom: '14px' }}>{nota.besteci}</div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '12px', borderTop: '1px solid rgba(255,255,255,0.06)', fontSize: '0.78rem', color: '#64748b' }}>
                    <span>{nota.enstrumanlar.slice(0, 2).join(', ')}</span>
                    <span style={{ color: '#cbd5e1', fontWeight: '600' }}>{nota.zorluk}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </main>

      {/* Alt Sabit Stüdyo Oynatıcı Çubuğu */}
      {calanNota && (
        <div
          style={{
            position: 'fixed',
            bottom: '16px',
            left: '50%',
            transform: 'translateX(-50%)',
            width: 'min(92%, 680px)',
            background: 'rgba(15, 19, 30, 0.92)',
            backdropFilter: 'blur(18px)',
            border: '1px solid rgba(251, 191, 36, 0.35)',
            borderRadius: '18px',
            padding: '12px 18px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '16px',
            zIndex: 40,
            boxShadow: '0 20px 50px rgba(0,0,0,0.65)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: '3px', height: '24px' }}>
              {[18, 24, 14, 22].map((h, i) => (
                <div key={i} className="eq-bar playing" style={{ height: `${h}px`, animationDelay: `${i * 0.12}s` }} />
              ))}
            </div>
            <div>
              <div style={{ fontSize: '0.92rem', fontWeight: '700', color: '#fff' }}>{calanNota.ad}</div>
              <div style={{ fontSize: '0.76rem', color: '#fbbf24' }}>
                {calanNota.makam} • {calanNota.bpm} BPM • Vuruş {aktifVurus}/4
              </div>
            </div>
          </div>

          <button
            onClick={sesiDurdur}
            style={{
              padding: '8px 16px',
              borderRadius: '10px',
              border: 'none',
              background: '#ef4444',
              color: '#fff',
              fontWeight: '700',
              fontSize: '0.84rem',
              cursor: 'pointer',
            }}
          >
            ■ Durdur
          </button>
        </div>
      )}

      {/* Eser Detay Modalı */}
      {seciliNota && (
        <div
          onClick={() => setSeciliNota(null)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0, 0, 0, 0.8)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
            zIndex: 50,
          }}
        >
          <div
            className="modal-box"
            onClick={(e) => e.stopPropagation()}
            style={{
              background: '#121621',
              border: '1px solid rgba(251, 191, 36, 0.25)',
              borderRadius: '22px',
              maxWidth: '580px',
              width: '100%',
              padding: '28px',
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

            <span style={{ fontSize: '0.75rem', fontWeight: '800', color: '#fbbf24', textTransform: 'uppercase' }}>
              {seciliNota.tur}
            </span>
            <h2 style={{ margin: '6px 0 4px', fontSize: '1.65rem' }}>{seciliNota.ad}</h2>
            <p style={{ margin: '0 0 20px', color: '#94a3b8' }}>{seciliNota.besteci}</p>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '12px',
                background: 'rgba(7,9,14,0.7)',
                padding: '16px',
                borderRadius: '14px',
                marginBottom: '20px',
                fontSize: '0.9rem',
              }}
            >
              <div>
                <div style={{ color: '#64748b', fontSize: '0.76rem' }}>Makam / Ton</div>
                <strong>{seciliNota.makam}</strong>
              </div>
              <div>
                <div style={{ color: '#64748b', fontSize: '0.76rem' }}>Usul / Ölçü</div>
                <strong>{seciliNota.usul}</strong>
              </div>
              <div>
                <div style={{ color: '#64748b', fontSize: '0.76rem' }}>Tempo</div>
                <strong>{seciliNota.bpm} BPM</strong>
              </div>
              <div>
                <div style={{ color: '#64748b', fontSize: '0.76rem' }}>Enstrümanlar</div>
                <strong>{seciliNota.enstrumanlar.join(', ')}</strong>
              </div>
            </div>

            <p style={{ color: '#cbd5e1', lineHeight: '1.65', marginBottom: '22px' }}>{seciliNota.aciklama}</p>

            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <button
                onClick={(e) => melodiCal(e, seciliNota)}
                style={{
                  flex: 1,
                  padding: '13px',
                  background: 'linear-gradient(135deg, #fbbf24, #d97706)',
                  color: '#07090e',
                  border: 'none',
                  borderRadius: '12px',
                  fontWeight: '800',
                  cursor: 'pointer',
                }}
              >
                {calanNota?.id === seciliNota.id ? '■ Önizlemeyi Durdur' : '▶ Melodiyi Dinle'}
              </button>
              <button
                onClick={() => alert('PDF indirme özelliği veritabanı (Supabase) bağlandığında aktif olacak!')}
                style={{
                  flex: 1,
                  padding: '13px',
                  background: 'rgba(255,255,255,0.08)',
                  color: '#fff',
                  border: '1px solid rgba(255,255,255,0.14)',
                  borderRadius: '12px',
                  fontWeight: '700',
                  cursor: 'pointer',
                }}
              >
                PDF İndir ({seciliNota.sayfa} Sayfa)
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
