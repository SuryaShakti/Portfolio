import type { Metadata } from 'next';

import {
  jetbrainsMono,
  instrumentSans,
  instrumentSerif,
  playfairDisplay,
  spaceGrotesk,
} from '@/styles/fonts';
import '@/styles/globals.css';

export const metadata: Metadata = {
  title: 'Surya Shakti — Frontend Engineer',
  description:
    'Frontend Engineer building fast, scalable web apps with React, Next.js, and TypeScript. 3+ years shipping AI-native products, micro-frontend architecture, and performance-critical interfaces.',
  openGraph: {
    title: 'Surya Shakti — Frontend Engineer',
    description:
      'Portfolio of Surya Shakti — React, Next.js, TypeScript. Two experiences: a terminal landing and an editorial magazine.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Surya Shakti — Frontend Engineer',
    description:
      'Frontend Engineer building fast, scalable web apps with React, Next.js, and TypeScript.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

const fontVariables = [
  jetbrainsMono.variable,
  instrumentSans.variable,
  instrumentSerif.variable,
  playfairDisplay.variable,
  spaceGrotesk.variable,
].join(' ');

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={fontVariables}>
      <body>{children}</body>
    </html>
  );
}
