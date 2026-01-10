import type { Metadata } from 'next';
import { Inter, Geist_Mono } from 'next/font/google';
import './globals.css';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'SOUTH Serbia | Geodetska i mjerna oprema',
    template: '%s | SOUTH Serbia',
  },
  description:
    'Ovlašćeni distributer SOUTH geodetske opreme u Srbiji. GNSS prijemnici, totalne stanice, nivelmani, dronovi, LiDAR i rješenja za monitoring.',
  keywords: [
    'geodetska oprema',
    'GNSS',
    'RTK',
    'totalne stanice',
    'nivelmani',
    'dronovi',
    'LiDAR',
    'geodezija Srbija',
    'SOUTH Serbia',
  ],
  authors: [{ name: 'SOUTH Serbia' }],
  creator: 'SOUTH Serbia',
  metadataBase: new URL('https://south.rs'),
  openGraph: {
    type: 'website',
    locale: 'sr_RS',
    alternateLocale: 'en_GB',
    siteName: 'SOUTH Serbia',
    title: 'SOUTH Serbia | Geodetska i mjerna oprema',
    description:
      'Ovlašćeni distributer SOUTH geodetske opreme u Srbiji. GNSS prijemnici, totalne stanice, nivelmani, dronovi, LiDAR i rješenja za monitoring.',
  },
  twitter: {
    card: 'summary_large_image',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html suppressHydrationWarning>
      <body className={`${inter.variable} ${geistMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
