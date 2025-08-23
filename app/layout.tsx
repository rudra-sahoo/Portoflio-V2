import './globals.css';
import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter'
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F7F3E9' },
    { media: '(prefers-color-scheme: dark)', color: '#0B1426' },
  ],
};

export const metadata: Metadata = {
  title: 'Alex Johnson - Full-Stack Developer & Designer',
  description: 'Modern portfolio showcasing innovative web development and design solutions. Specialized in React, Next.js, and cutting-edge web technologies.',
  keywords: 'web developer, full-stack developer, react developer, next.js, portfolio, ui/ux design',
  authors: [{ name: 'Alex Johnson' }],
  creator: 'Alex Johnson',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    title: 'Alex Johnson - Full-Stack Developer & Designer',
    description: 'Modern portfolio showcasing innovative web development and design solutions.',
    siteName: 'Alex Johnson Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Alex Johnson - Full-Stack Developer & Designer',
    description: 'Modern portfolio showcasing innovative web development and design solutions.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className={`${inter.className} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}