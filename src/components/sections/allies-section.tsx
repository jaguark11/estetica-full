
"use client";

import { useState } from 'react';
import { AnimateOnScroll } from "@/components/animate-on-scroll";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Plus, Trash } from "lucide-react";
import type { useSiteContent } from "@/hooks/use-site-content";

type AlliesSectionProps = {
  context: ReturnType<typeof useSiteContent>;
};

export default function AlliesSection({ context }: AlliesSectionProps) {
  const { siteContent, isAdmin, addAlly, deleteAlly } = context;
  const [newAllyName, setNewAllyName] = useState('');

  const handleAddAlly = () => {
    if (newAllyName.trim()) {
      addAlly(newAllyName.trim());
      setNewAllyName('');
    }
  };

  return (
    <section id="allies">
      <AnimateOnScroll className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight font-headline">Marcas & Aliados</h2>
        <p className="mt-2 text-lg text-secondary-foreground font-headline">
          Majestuosos
        </p>
      </AnimateOnScroll>
      
      <AnimateOnScroll delay="0.2s">
        <div className="flex flex-wrap justify-center items-center gap-4 mb-12">
          {siteContent!.allies.map(ally => (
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
                {siteContent!.allies.map(ally => (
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
        </AnimateOnScroll>
      )}
    </section>
  );
}
