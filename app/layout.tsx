import type {Metadata} from 'next';
import {Inter, Noto_Sans_SC} from 'next/font/google';
import './globals.css';

const inter = Inter({subsets: ['latin'], variable: '--font-inter'});
const notoSc = Noto_Sans_SC({subsets: ['latin'], variable: '--font-noto-sc'});

export const metadata: Metadata = {
  title: 'MY RN Care Companion',
  description: 'Professional RN care companion service in Maryland.'
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html suppressHydrationWarning>
      <body className={`${inter.variable} ${notoSc.variable} antialiased bg-white text-slate-800`}>
        {children}
      </body>
    </html>
  );
}
