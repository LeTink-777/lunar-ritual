import type { Metadata, Viewport } from 'next';
import { Cormorant, Golos_Text } from 'next/font/google';
import './globals.css';
import { SITE } from '@/lib/content';

const display = Cormorant({
  weight: ['400','600','700'],
  subsets: ['latin', 'cyrillic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const body = Golos_Text({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-golos',
  display: 'swap',
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || SITE.url;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Лунный ритуал на деньги сегодня — фазы луны и финансы',
  description:
    'Денежный ритуал по фазе луны на сегодня. Новолуние, полнолуние и каждая фаза — свой ритуал для привлечения денег. Обновляется каждый день.',
  keywords: [
    'лунный ритуал на деньги',
    'ритуал по фазе луны',
    'денежный ритуал сегодня',
    'фаза луны и деньги',
    'новолуние ритуал деньги',
    'полнолуние ритуал деньги',
    'лунный календарь ритуалы',
  ],
  authors: [{ name: 'Евдокимов Даниил Владимирович' }],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'ru_RU',
    url: siteUrl,
    siteName: SITE.name,
    title: 'Лунный ритуал на деньги сегодня',
    description: 'Свой ритуал для каждой фазы луны. Обновляется каждый день.',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: SITE.name }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Лунный ритуал на деньги сегодня',
    description: 'Свой ритуал для каждой фазы луны. Обновляется каждый день.',
    images: ['/og.png'],
  },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
    shortcut: '/favicon-32x32.png',
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: '#05080F',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
