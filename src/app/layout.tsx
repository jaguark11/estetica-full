import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { Playfair_Display, Poppins } from 'next/font/google';
import TiktokBubble from '@/components/ui/tiktok-bubble';

export const metadata: Metadata = {
  title: 'KaroPaz',
  description: 'Majestic and Professional Aesthetic Brand',
};

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair-display',
  display: 'swap',
  weight: ['400', '700', '900'],
});

const poppins = Poppins({
  subsets: ['latin'],
  variable: '--font-poppins',
  display: 'swap',
  weight: ['300', '400', '500'],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${poppins.variable}`}>
      <body className="font-body antialiased">
        {children}
        <Toaster />
        <TiktokBubble />
      </body>
    </html>
  );
}
