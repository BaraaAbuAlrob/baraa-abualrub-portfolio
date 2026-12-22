import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://baraa-abualrob-portfolio.web.app'),
  title: 'Baraa Abu Al-rub — Mobile Developer',
  description: 'Selected mobile apps, Android projects, and product work by Baraa Abu Al-rub.',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    title: 'Baraa Abu Al-rub — Mobile Developer',
    description: 'Selected work, engineering experience, and a little about how I build.',
    url: 'https://baraa-abualrob-portfolio.web.app/',
    images: ['/assets/baraa.jpg'],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" dir="ltr"><head>
    <meta name="theme-color" content="#080b12" />
    <link rel="icon" href="/assets/github-avatar.jpg" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
    <link href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Manrope:wght@400;500;600;700;800&family=Noto+Sans+Arabic:wght@400;500;600;700&display=swap" rel="stylesheet" />
  </head><body>{children}</body></html>;
}
