
'use client';

import { useState } from 'react';
import { LifeBuoy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { useSiteContent } from '@/hooks/use-site-content';

export default function SupportBubble() {
  const [isOpen, setIsOpen] = useState(false);
  const [report, setReport] = useState('');
  const { toast } = useToast();
  const { siteContent } = useSiteContent();

  const supportEmail = siteContent?.contact.supportEmail;

  const handleSubmit = () => {
    if (!supportEmail) {
      toast({
        title: 'Error',
        description: 'La dirección de correo de soporte no está configurada.',
        variant: 'destructive',
      });
      return;
    }

    if (report.trim().length < 10) {
      toast({
        title: 'Reporte muy corto',
        description: 'Por favor, describe el problema con más detalle.',
        variant: 'destructive',
      });
      return;
    }

    const subject = 'Reporte de Problema - Sitio Web KaroPaz';
    const body = `Hola, equipo de KaroPaz. He encontrado el siguiente problema en el sitio web:\n\n---\n\n${report}`;
    window.location.href = `mailto:${supportEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    toast({
      title: 'Abriendo cliente de correo',
      description: 'Gracias por tu reporte. Serás redirigido para enviar el mensaje.',
    });

    setReport('');
    setIsOpen(false);
  };

  return (
    <>
      <Button
        variant="outline"
        size="icon"
        className="fixed bottom-6 left-6 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-background/80 backdrop-blur-sm shadow-lg transition-transform hover:scale-110 floating-bubble"
        aria-label="Reportar un problema"
        onClick={() => setIsOpen(true)}
      >
        <LifeBuoy className="h-8 w-8 text-muted-foreground" />
      </Button>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Atención al Cliente</DialogTitle>
            <DialogDescription>
              Si has encontrado un error, bug o cualquier falla en nuestro sitio, por favor, háznoslo saber. Tu ayuda es invaluable para mejorar nuestra plataforma.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4 space-y-4">
            <Textarea
              value={report}
              onChange={(e) => setReport(e.target.value)}
              placeholder="Describe el problema que encontraste..."
              rows={5}
            />
            <Button onClick={handleSubmit} className="w-full">
              Enviar Reporte
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
