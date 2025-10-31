
"use client";

import Image from "next/image";
import { AnimateOnScroll } from "@/components/animate-on-scroll";
import { Button } from "@/components/ui/button";
import { Plus, Trash, Edit } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useState } from "react";
import type { useSiteContent } from "@/hooks/use-site-content";
import type { BeforeAfter } from "@/lib/types";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";

type BeforeAfterSectionProps = {
  context: ReturnType<typeof useSiteContent>;
};

const beforeAfterSchema = z.object({
  title: z.string().min(1, "El título es requerido."),
  beforeImageSrc: z.string().url("Debe ser una URL válida."),
  afterImageSrc: z.string().url("Debe ser una URL válida."),
});

export default function BeforeAfterSection({ context }: BeforeAfterSectionProps) {
  const { siteContent, isAdmin, addBeforeAfter, updateBeforeAfter, deleteBeforeAfter } = context;
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<BeforeAfter | null>(null);

  const handleOpenForm = (item: BeforeAfter | null = null) => {
    setEditingItem(item);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setEditingItem(null);
    setIsFormOpen(false);
  };

  return (
    <section id="before-after">
      <AnimateOnScroll className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight font-headline">Resultados que Inspiran Confianza</h2>
        <p className="mt-2 text-lg text-muted-foreground max-w-2xl mx-auto">
          Cada transformación es una historia de éxito y dedicación.
        </p>
      </AnimateOnScroll>
      
      <Carousel
        opts={{
          align: "start",
          loop: true,
        }}
        className="w-full max-w-4xl mx-auto"
      >
        <CarouselContent>
          {siteContent!.beforeAndAfter.map((item) => (
            <CarouselItem key={item.id} className="md:basis-1/2">
              <div className="p-1 h-full">
                <Card className="overflow-hidden shadow-lg group">
                  <CardContent className="p-4">
                    <div className="grid grid-cols-2 gap-2">
                      <div className="relative">
                        <Image
                          src={item.beforeImage.src}
                          alt={item.beforeImage.alt}
                          width={400}
                          height={400}
                          loading="lazy"
                          className="object-cover w-full aspect-square rounded-md"
                          data-ai-hint={item.beforeImage.hint}
                        />
                        <div className="absolute top-2 left-2 bg-black/60 text-white text-xs px-2 py-1 rounded-full pointer-events-none">Antes</div>
                      </div>
                      <div className="relative">
                        <Image
                          src={item.afterImage.src}
                          alt={item.afterImage.alt}
                          width={400}
                          height={400}
                          loading="lazy"
                          className="object-cover w-full aspect-square rounded-md"
                          data-ai-hint={item.afterImage.hint}
                        />
                        <div className="absolute top-2 left-2 bg-black/60 text-white text-xs px-2 py-1 rounded-full pointer-events-none">Después</div>
                      </div>
                    </div>
                  </CardContent>
                  <div className="p-4 pt-2 text-center">
                    <p className="font-semibold text-lg">{item.title}</p>
                  </div>
                   {isAdmin && (
                        <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                            <Button variant="secondary" size="icon" className="h-8 w-8" onClick={() => handleOpenForm(item)}>
                                <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="destructive" size="icon" className="h-8 w-8" onClick={() => deleteBeforeAfter(item.id)}>
                                <Trash className="h-4 w-4" />
                            </Button>
                        </div>
                    )}
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="-left-4 sm:-left-10" />
        <CarouselNext className="-right-4 sm:-right-10" />
      </Carousel>

      {isAdmin && (
        <div className="text-center mt-12">
            <Button onClick={() => handleOpenForm()}>
              <Plus className="mr-2 h-4 w-4" /> Añadir Antes y Después
            </Button>
        </div>
      )}

      {isAdmin && (
        <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editingItem ? "Editar Elemento" : "Añadir Nuevo Antes y Después"}</DialogTitle>
            </DialogHeader>
            <BeforeAfterForm
              item={editingItem}
              onSave={(data) => {
                const fullData = {
                  ...data,
                  beforeImage: { src: data.beforeImageSrc, alt: `${data.title} antes`, hint: 'woman portrait' },
                  afterImage: { src: data.afterImageSrc, alt: `${data.title} después`, hint: 'woman makeup' },
                };
                if (editingItem) {
                  updateBeforeAfter({ ...editingItem, ...fullData });
                } else {
                  addBeforeAfter(fullData);
                }
                handleCloseForm();
              }}
            />
          </DialogContent>
        </Dialog>
      )}
    </section>
  );
}

function BeforeAfterForm({ item, onSave }: { item: BeforeAfter | null, onSave: (data: z.infer<typeof beforeAfterSchema>) => void }) {
    const form = useForm<z.infer<typeof beforeAfterSchema>>({
        resolver: zodResolver(beforeAfterSchema),
        defaultValues: item ? { 
            title: item.title,
            beforeImageSrc: item.beforeImage.src,
            afterImageSrc: item.afterImage.src,
        } : { title: "", beforeImageSrc: "", afterImageSrc: "" }
    });

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSave)} className="space-y-4">
                <FormField control={form.control} name="title" render={({ field }) => (
                    <FormItem><FormLabel>Título</FormLabel><FormControl><Input placeholder="Ej., Rejuvenecimiento de Piel" {...field} /></FormControl><FormMessage /></FormItem>
                )}/>
                <FormField control={form.control} name="beforeImageSrc" render={({ field }) => (
                    <FormItem><FormLabel>URL Imagen de Antes</FormLabel><FormControl><Input placeholder="https://..." {...field} /></FormControl><FormMessage /></FormItem>
                )}/>
                <FormField control={form.control} name="afterImageSrc" render={({ field }) => (
                    <FormItem><FormLabel>URL Imagen de Después</FormLabel><FormControl><Input placeholder="https://..." {...field} /></FormControl><FormMessage /></FormItem>
                )}/>
                <div className="flex justify-end pt-4">
                    <Button type="submit">{item ? "Guardar Cambios" : "Añadir Elemento"}</Button>
                </div>
            </form>
        </Form>
    )
}
