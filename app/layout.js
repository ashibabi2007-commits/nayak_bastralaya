import './globals.css';

export const metadata = {
  title: 'NAYAK SAMBALPURI BASTRALAYA | Sambalpuri Cotton and Silk Saree',
  description: 'NAYAK SAMBALPURI BASTRALAYA - Manufactured of Sambalpuri cotton and silk saree. Located at Sindurpank chowk, Sambalpur, Odisha.',
  keywords: ['NAYAK SAMBALPURI BASTRALAYA', 'Sambalpuri saree', 'cotton saree', 'silk saree', 'Sambalpur Odisha'],
  openGraph: {
    title: 'NAYAK SAMBALPURI BASTRALAYA',
    description: 'Manufactured of Sambalpuri cotton and silk saree',
    type: 'website'
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
