import { Instagram, Facebook, MessageCircle, Phone, Mail, MapPin } from 'lucide-react';
import Link from 'next/link';
import { Logo } from '../ui/logo';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="border-t bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-center md:text-left">
          {/* Brand Section */}
          <div className="flex flex-col items-center md:items-start">
             <Link href="/" className="flex items-center gap-2 mb-4">
              <Logo className="h-12 w-auto" />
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
                <a href="tel:+1234567890" className="hover:text-primary">+1 (234) 567-89</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={20} className="text-primary" />
                <a href="mailto:contacto@karopaz.com" className="hover:text-primary">contacto@karopaz.com</a>
              </li>
              <li className="flex items-center gap-3">
                <MapPin size={20} className="text-primary" />
                <span>Calle Ficticia 123, Medellín, Colombia</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t mt-12 pt-6 text-center text-sm text-muted-foreground">
          <p>&copy; {currentYear} KaroPaz. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
