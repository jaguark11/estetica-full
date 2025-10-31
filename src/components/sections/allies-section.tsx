
"use client";

import { useState } from 'react';
import Image from 'next/image';
import { AnimateOnScroll } from "@/components/animate-on-scroll";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Plus, Trash } from "lucide-react";
import type { useSiteContent } from "@/hooks/use-site-content";
import { SectionTitle } from '../ui/section-title';

type AlliesSectionProps = {
  context: ReturnType<typeof useSiteContent>;
};

export default function AlliesSection({ context }: AlliesSectionProps) {
  const { siteContent, isAdmin, addAlly, deleteAlly, updateContent } = context;
  const [newAllyName, setNewAllyName] = useState('');
  
  const content = siteContent?.allies;

  if (!content) {
    return null; // Or a loading skeleton
  }

  const handleAddAlly = () => {
    if (newAllyName.trim()) {
      addAlly(newAllyName.trim());
      setNewAllyName('');
    }
  };

  return (
    <section id="allies" className="relative py-20 sm:py-32 w-full flex items-center justify-center text-center rounded-2xl overflow-hidden">
      {content.image && (
        <Image
          src={content.image.src}
          alt={content.image.alt || "Imagen de fondo de la sección de aliados"}
          fill
          className="object-cover"
          data-ai-hint={content.image.hint}
        />
      )}
      <div className="absolute inset-0 bg-black/70" />
      <div className="relative z-10 p-4 w-full">
        <AnimateOnScroll className="mb-12">
          <SectionTitle
            title="Marcas & Aliados"
            subtitle="Majestuosos"
          />
        </AnimateOnScroll>
        
        <AnimateOnScroll delay="0.2s">
          <div className="flex flex-wrap justify-center items-center gap-4 mb-12">
            {content.list && content.list.map(ally => (
              <Button key={ally.id} variant="secondary" size="lg" className="bg-foreground text-background hover:bg-foreground/80 shadow-md">
                {ally.name}
              </Button>
            ))}
          </div>
        </AnimateOnScroll>

        {isAdmin && (
          <AnimateOnScroll delay="0.4s" className="max-w-2xl mx-auto">
            <Card className="bg-card/50">
              <CardHeader>
                <CardTitle>Gestionar Aliados</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {content.list && content.list.map(ally => (
                    <div key={ally.id} className="flex items-center justify-between bg-background p-2 rounded-md">
                      <span>{ally.name}</span>
                      <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive" onClick={() => deleteAlly(ally.id)}>
                        <Trash className="h-4 w-4" />
                        <span className="sr-only">Borrar</span>
                      </Button>
                    </div>
                  ))}
                </div>
                <div className="mt-6 flex gap-2">
                  <Input 
                    value={newAllyName}
                    onChange={(e) => setNewAllyName(e.target.value)}
                    placeholder="Nombre del nuevo aliado"
                    className="bg-background"
                    onKeyDown={(e) => e.key === 'Enter' && handleAddAlly()}
                  />
                  <Button onClick={handleAddAlly} className="bg-foreground text-background hover:bg-foreground/90">
                    <Plus className="mr-2 h-4 w-4" /> Aliado
                  </Button>
                </div>
              </CardContent>
            </Card>
             {content.image && (
                <div className="mt-6 w-full max-w-md mx-auto">
                    <Input
                        defaultValue={content.image.src}
                        onBlur={(e) => updateContent('allies.image.src', e.target.value)}
                        className="bg-white/10 border-dashed text-center h-auto py-2 text-white text-xs placeholder-white/50"
                        placeholder="Ingresar nueva URL de imagen de fondo"
                    />
                </div>
            )}
          </AnimateOnScroll>
        )}
      </div>
    </section>
  );
}
