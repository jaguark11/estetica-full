import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { Playfair_Display, Poppins } from 'next/font/google';
import TiktokBubble from '@/components/ui/tiktok-bubble';
import { ThemeProvider } from '@/components/theme-provider';
import SupportBubble from '@/components/ui/support-bubble';

export const metadata: Metadata = {
  title: 'KaroPaz',
  description: 'Marca Estética Majestuosa y Profesional',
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
    <html lang="es" className={`${playfair.variable} ${poppins.variable}`} suppressHydrationWarning>
      <body className="font-body antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster />
          <TiktokBubble />
          <SupportBubble />
        </ThemeProvider>
      </body>
    </html>
  );
}
