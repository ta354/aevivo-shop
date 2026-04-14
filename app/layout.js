import './globals.css';

export const metadata = {
  title: 'Aevivo — Precision Peptides for Controlled Longevity',
  description: 'European-grade research peptides. EU GMP certified. HPLC verified ≥99% purity. Certificate of Analysis with every order. Pre-filled pen format.',
  openGraph: {
    title: 'Aevivo — Precision Peptides for Controlled Longevity',
    description: 'European-grade research peptides. EU GMP certified. Full analytical documentation.',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' fill='%230F1B3D'/><text x='50%' y='55%' dominant-baseline='middle' text-anchor='middle' font-size='18' font-family='Georgia' fill='%23D6C5A4' font-weight='700'>A</text></svg>" />
      </head>
      <body>{children}</body>
    </html>
  );
}
