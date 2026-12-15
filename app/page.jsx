export default function Home() {
  const ornekNotalar = [
    { id: 1, ad: 'Nihavend Longa', besteci: 'Kevser Hanım', tur: 'Türk Sanat Müziği', usul: 'Nim Sofyan' },
    { id: 2, ad: 'Uzun İnce Bir Yoldayım', besteci: 'Aşık Veysel', tur: 'Türk Halk Müziği', usul: '4/4' },
    { id: 3, ad: 'Kürdilihicazkâr Peşrev', besteci: 'Vasilaki', tur: 'Türk Sanat Müziği', usul: 'Devrikebir' },
  ];

  return (
    <main style={{ maxWidth: '900px', margin: '0 auto', padding: '40px 20px' }}>
      <header style={{ borderBottom: '2px solid #e2e8f0', paddingBottom: '20px', marginBottom: '30px' }}>
        <h1 style={{ margin: 0, fontSize: '2.2rem', color: '#0f172a' }}>🎵 Nota Arşivi</h1>
        <p style={{ margin: '8px 0 0', color: '#64748b' }}>
          Temiz dizgili, mobil uyumlu Türkçe nota arşivi — 1. Aşama Canlı Test
        </p>
      </header>

      <section style={{ display: 'grid', gap: '16px' }}>
        {ornekNotalar.map((nota) => (
          <div
            key={nota.id}
            style={{
              background: '#ffffff',
              padding: '20px',
              borderRadius: '12px',
              border: '1px solid #e2e8f0',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div>
              <h2 style={{ margin: '0 0 6px', fontSize: '1.2rem', color: '#0f172a' }}>{nota.ad}</h2>
              <p style={{ margin: 0, fontSize: '0.95rem', color: '#475569' }}>
                {nota.besteci} • {nota.tur}
              </p>
            </div>
            <span
              style={{
                background: '#f1f5f9',
                color: '#334155',
                padding: '6px 12px',
                borderRadius: '20px',
                fontSize: '0.85rem',
                fontWeight: '600',
              }}
            >
              {nota.usul}
            </span>
          </div>
        ))}
      </section>
    </main>
  );
}
