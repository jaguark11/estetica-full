'use client';

import Link from 'next/link';
import { cn } from '@/lib/utils';

const TikTokIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={cn('h-8 w-8', className)}
  >
    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.3-4.08-1.03-1.06-.64-1.97-1.56-2.64-2.71-1.22-2.08-1.63-4.52-1.09-6.93.48-2.05 1.75-3.8 3.48-4.97.5-.33.95-.73 1.4-1.15.22-.2.44-.41.66-.61-.01 1.77.01 3.54.01 5.31 0 .79-.35 1.56-1.01 2.08-.88.68-2.02.83-3.11.33-.8-.36-1.44-1.02-1.88-1.8-.45-.79-.67-1.7-.65-2.65.03-1.1.28-2.19.78-3.18.57-1.1 1.48-1.93 2.62-2.5.2-.1.41-.18.62-.25.03-1.16.03-2.31.02-3.47-.03-2.43-.88-4.73-2.4-6.52-1.39-1.66-3.23-2.9-5.22-3.55v-4.04c.94.13 1.86.38 2.75.75 1.03.41 1.98.98 2.83 1.71.9.75 1.64 1.68 2.22 2.76.21.38.4.78.58 1.19.64.04 1.28.06 1.93.07.21-1.48.4-2.97.58-4.45.01-.1.02-.2.03-.3z"></path>
  </svg>
);

export default function TiktokBubble() {
  return (
    <Link
      href="https://www.tiktok.com"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-black text-white shadow-lg transition-transform hover:scale-110 floating-bubble"
      aria-label="Follow us on TikTok"
    >
      <TikTokIcon />
    </Link>
  );
}
