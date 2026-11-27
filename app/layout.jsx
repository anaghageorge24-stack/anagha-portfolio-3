import './globals.css';
import { Bebas_Neue, Instrument_Sans } from 'next/font/google';
import { profile } from '@/data/content';

const display = Bebas_Neue({ subsets: ['latin'], weight: '400', variable: '--font-display', display: 'swap' });
const sans = Instrument_Sans({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });

export const metadata = {
  title: `${profile.shortName} | Pharmaceutical Science graduate`,
  description: profile.description,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-AU" className={`${display.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
