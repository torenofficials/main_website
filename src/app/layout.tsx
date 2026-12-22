import type { Metadata } from 'next';
import { Oswald, Open_Sans } from 'next/font/google';
import './globals.css';

const oswald = Oswald({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-oswald',
  display: 'swap',
});

const openSans = Open_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-open-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'TOREN | Software Development & Digital Solutions',
  description:
    'TOREN designs and develops modern software, intelligent digital experiences, and scalable technology solutions for businesses and ambitious ideas.',
  keywords: [
    'TOREN',
    'software development',
    'web application development',
    'custom software',
    'backend API',
    'AI solutions',
    'software consulting',
  ],
  icons: {
    icon: '/brand/favicon.svg',
    shortcut: '/brand/favicon.svg',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${oswald.variable} ${openSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
