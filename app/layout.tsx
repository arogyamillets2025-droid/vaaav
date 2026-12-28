import './globals.css';
import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import Header from '@/src/components/Header';
import Footer from '@/src/components/Footer';
import WhatsAppFloat from '@/src/components/WhatsAppFloat';
import { siteConfig } from '@/src/data/site';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.domain),
  title: {
    default: `${siteConfig.name} — Authentic Indian Forest & Food Products`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    'forest products India',
    'medicinal herbs exporter',
    'Ayurvedic herbs wholesale',
    'natural food crops India',
    'Farmer Producer Company',
    'VAAAV Natural',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: siteConfig.legalName,
    title: `${siteConfig.name} — Authentic Indian Forest & Food Products`,
    description: siteConfig.description,
    url: siteConfig.domain,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.name} — Authentic Indian Forest & Food Products`,
    description: siteConfig.description,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="flex min-h-screen flex-col font-sans">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
