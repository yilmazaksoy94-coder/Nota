export const metadata = {
  title: 'Nota Arşivi',
  description: 'Modern Türkçe Nota Arşivi ve Müzik Platformu',
};

export default function RootLayout({ children }) {
  return (
    <html lang="tr">
      <body style={{ margin: 0, fontFamily: 'system-ui, sans-serif', backgroundColor: '#faf8f5', color: '#1e293b' }}>
        {children}
      </body>
    </html>
  );
}
