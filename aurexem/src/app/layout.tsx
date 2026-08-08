import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import dynamic from 'next/dynamic';
import AriaChat from '@/app/components/AriaChat';
const N8nChat = dynamic(() => import('@/app/components/N8nChat'), { ssr: false });


const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

const siteUrl = 'https://aurexem.com';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Aurexem – Modern Websites. Real Business Growth.',
    template: '%s | Aurexem',
  },
  description:
    'Aurexem builds fast, conversion-focused React & Next.js websites for startups and businesses. From Figma designs to high-performing web applications.',
  keywords: [
    'web development agency',
    'Next.js developers',
    'React website design',
    'custom web applications',
    'Aurexem',
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Aurexem',
    url: siteUrl,
    logo: `${siteUrl}/images/hero-bg.png`,
    description:
      'Aurexem builds fast, conversion-focused React & Next.js websites for startups and businesses.',
    sameAs: [
      'https://www.instagram.com/aurexem',
      'https://www.linkedin.com/company/aurexem',
      'https://github.com/aurexem',
    ],
  };

  return (
    <html lang="en" className={`${inter.variable} ${mono.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased bg-base-black text-white">
        <Header />
        <main>{children}</main>
        <Footer />
        <AriaChat />
      </body>
    </html>
  );
}