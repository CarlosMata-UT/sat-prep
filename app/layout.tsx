import type { Metadata, Viewport } from 'next';
import { Lexend } from 'next/font/google';
import type { ReactNode } from 'react';
import 'katex/dist/katex.min.css';
import './globals.css';

// Next.js downloads the font during the build and serves it from this site.
const lexend = Lexend({ subsets: ['latin'], variable: '--font' });

export const metadata: Metadata = { title: 'SAT Prep' };
export const viewport: Viewport = { themeColor: '#ffc93c' };

export default function RootLayout({ children }: { children: ReactNode })
{
  return (
    <html lang="en" className={lexend.variable}>
      <body>{children}</body>
    </html>
  );
}
