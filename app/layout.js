import './globals.css';

export const metadata = {
  title: 'Aevivo — Precision Peptides',
  description: 'Research grade peptides synthesized under GMP conditions. HPLC verified purity. Certificate of Analysis with every order.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
