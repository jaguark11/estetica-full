
import { Instagram, Facebook, MessageCircle, Phone, Mail, MapPin, LifeBuoy } from 'lucide-react';
import Link from 'next/link';
import { Logo } from '../ui/logo';
import type { ContactInfo } from '@/lib/types';
import { Input } from '../ui/input';

type FooterProps = {
  contactInfo: ContactInfo;
  isAdmin: boolean;
  updateContent: (path: string, value: any) => void;
};

export default function Footer({ contactInfo, isAdmin, updateContent }: FooterProps) {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="border-t bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-center md:text-left">
          {/* Brand Section */}
          <div className="flex flex-col items-center md:items-start">
             <Link href="/" className="flex items-center gap-2 mb-4">
              <Logo className="h-10 w-auto" />
            </Link>
            <h3 className="text-xl font-headline font-bold text-primary">KaroPaz</h3>
            <p className="mt-2 text-muted-foreground">
              Tu santuario de belleza y bienestar.
            </p>
            <div className="flex space-x-4 mt-4">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary">
                <Instagram size={24} />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary">
                <Facebook size={24} />
              </a>
              <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary">
                <MessageCircle size={24} />
              </a>
            </div>
          </div>

          {/* Empty column for spacing on larger screens */}
          <div className="hidden lg:block"></div>

          {/* Contact Section */}
          <div className="flex flex-col items-center md:items-start">
            <h3 className="text-lg font-headline font-semibold mb-4">Contacto</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-3">
                <Phone size={20} className="text-primary" />
                {isAdmin ? (
                  <Input
                    defaultValue={contactInfo.phone}
                    onBlur={(e) => updateContent('contact.phone', e.target.value)}
                    className="bg-transparent border-dashed h-auto py-1 px-2 text-sm"
                  />
                ) : (
                  <a href={`tel:${contactInfo.phone}`} className="hover:text-primary">{contactInfo.phone}</a>
                )}
              </li>
              <li className="flex items-center gap-3">
                <Mail size={20} className="text-primary" />
                 {isAdmin ? (
                  <Input
                    defaultValue={contactInfo.email}
                    onBlur={(e) => updateContent('contact.email', e.target.value)}
                    className="bg-transparent border-dashed h-auto py-1 px-2 text-sm"
                  />
                ) : (
                  <a href={`mailto:${contactInfo.email}`} className="hover:text-primary">{contactInfo.email}</a>
                )}
              </li>
              <li className="flex items-center gap-3">
                <MapPin size={20} className="text-primary" />
                 {isAdmin ? (
                  <Input
                    defaultValue={contactInfo.address}
                    onBlur={(e) => updateContent('contact.address', e.target.value)}
                    className="bg-transparent border-dashed h-auto py-1 px-2 text-sm"
                  />
                ) : (
                  <span>{contactInfo.address}</span>
                )}
              </li>
               <li className="flex items-center gap-3">
                <LifeBuoy size={20} className="text-primary" />
                 {isAdmin ? (
                  <Input
                    defaultValue={contactInfo.supportEmail}
                    onBlur={(e) => updateContent('contact.supportEmail', e.target.value)}
                    className="bg-transparent border-dashed h-auto py-1 px-2 text-sm"
                    placeholder="Correo de soporte"
                  />
                ) : (
                  <span>Soporte Técnico</span>
                )}
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t mt-12 pt-6 flex justify-between items-center text-sm text-muted-foreground">
          <p>&copy; {currentYear} KaroPaz. Todos los derechos reservados.</p>
          <p className="font-signature italic">KristianCreator</p>
        </div>
      </div>
    </footer>
  );
}
