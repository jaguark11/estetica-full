import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Logo({ className }: { className?: string }) {
  const logoImage = PlaceHolderImages.find(img => img.id === 'logo');
  
  return (
    <Image
      src={logoImage?.imageUrl || "https://placehold.co/100x100/DB2777/DB2777.png"}
      alt="KaroPaz Logo"
      width={100}
      height={100}
      className={className}
      priority
    />
  );
}
