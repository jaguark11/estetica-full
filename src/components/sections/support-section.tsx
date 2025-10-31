
"use client";

import { useState } from 'react';
import { AnimateOnScroll } from "@/components/animate-on-scroll";
import { SectionTitle } from '../ui/section-title';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Textarea } from '../ui/textarea';
import { Button } from '../ui/button';
import { useToast } from '@/hooks/use-toast';

type SupportSectionProps = {
  supportEmail: string;
};

export default function SupportSection({ supportEmail }: SupportSectionProps) {
  const [report, setReport] = useState('');
  const { toast } = useToast();

  const handleSubmit = () => {
    if (report.trim().length < 10) {
      toast({
        title: "Reporte muy corto",
        description: "Por favor, describe el problema con más detalle.",
        variant: "destructive",
      });
      return;
    }

    const subject = "Reporte de Problema - Sitio Web KaroPaz";
    const body = `Hola, equipo de KaroPaz. He encontrado el siguiente problema en el sitio web:\n\n---\n\n${report}`;
    window.location.href = `mailto:${supportEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    toast({
      title: "Abriendo cliente de correo",
      description: "Gracias por tu reporte. Serás redirigido a tu aplicación de correo para enviar el mensaje.",
    });

    setReport('');
  };

  return (
    <section id="support" className="py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <AnimateOnScroll className="mb-12">
          <SectionTitle
            title="Atención al Cliente"
          />
        </AnimateOnScroll>
        
        <AnimateOnScroll delay="0.2s">
          <Card className="max-w-2xl mx-auto bg-card/50">
            <CardHeader>
              <CardTitle>¿Tienes algún problema?</CardTitle>
              <CardDescription>
                Si has encontrado un error, un bug o cualquier falla en nuestro sitio, por favor, háznoslo saber. Tu ayuda es invaluable para mejorar nuestra plataforma.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea
                value={report}
                onChange={(e) => setReport(e.target.value)}
                placeholder="Describe el problema que encontraste..."
                rows={5}
              />
              <Button onClick={handleSubmit} className="w-full">
                Enviar Reporte
              </Button>
            </CardContent>
          </Card>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
