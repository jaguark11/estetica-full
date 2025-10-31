
"use client";

import Image from "next/image";
import { AnimateOnScroll } from "@/components/animate-on-scroll";
import { Button } from "@/components/ui/button";
import { Plus, Trash, Edit } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useState } from "react";
import type { useSiteContent } from "@/hooks/use-site-content";
import type { GalleryImage } from "@/lib/types";
import { SectionTitle } from "../ui/section-title";
import { Checkbox } from "../ui/checkbox";

type GallerySectionProps = {
  context: ReturnType<typeof useSiteContent>;
};

const imageSchema = z.object({
    src: z.string().url("Debe ser una URL válida."),
    alt: z.string().min(1, "El texto alternativo es requerido."),
    hint: z.string().optional(),
    notify: z.boolean().default(false),
});

export default function GallerySection({ context }: GallerySectionProps) {
  const { siteContent, isAdmin, addGalleryImage, deleteGalleryImage, updateGalleryImage } = context;
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingImage, setEditingImage] = useState<GalleryImage | null>(null);
  const [viewingImage, setViewingImage] = useState<GalleryImage | null>(null);

  const handleOpenForm = (image: GalleryImage | null = null) => {
    setEditingImage(image);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setEditingImage(null);
    setIsFormOpen(false);
  };

  return (
    <section id="gallery">
      <AnimateOnScroll className="text-center mb-12">
        <SectionTitle 
          title="Galería"
          subtitle="Una colección curada de momentos y diseños que encarnan nuestra estética."
        />
      </AnimateOnScroll>
      <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
        {siteContent!.gallery.map((image, index) => (
          <AnimateOnScroll key={image.id} delay={`${index * 0.05}s`}>
            <div className="relative group overflow-hidden rounded-lg cursor-pointer" onClick={() => setViewingImage(image)}>
                <Image
                    src={image.src}
                    alt={image.alt}
                    width={600}
                    height={800}
                    loading="lazy"
                    className="w-full h-auto object-cover"
                    data-ai-hint={image.hint}
                />
                {isAdmin && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity gap-2">
                        <Button variant="secondary" size="icon" className="h-9 w-9" onClick={(e) => { e.stopPropagation(); handleOpenForm(image); }}>
                            <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="destructive" size="icon" className="h-9 w-9" onClick={(e) => { e.stopPropagation(); deleteGalleryImage(image.id); }}>
                            <Trash className="h-5 w-5" />
                        </Button>
                    </div>
                )}
            </div>
          </AnimateOnScroll>
        ))}
      </div>

      {isAdmin && (
        <div className="text-center mt-12">
           <Button onClick={() => handleOpenForm()}>
              <Plus className="mr-2 h-4 w-4" /> Añadir Imagen
            </Button>
        </div>
      )}

      {isAdmin && (
        <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{editingImage ? "Editar Imagen" : "Añadir Nueva Imagen"}</DialogTitle>
              </DialogHeader>
              <ImageForm 
                image={editingImage}
                onSave={(data) => {
                  if (editingImage) {
                    updateGalleryImage({ ...editingImage, ...data });
                  } else {
                    addGalleryImage({...data, hint: data.hint || 'imagen personalizada'}, data.notify);
                  }
                  handleCloseForm();
              }}/>
            </DialogContent>
        </Dialog>
      )}

      {viewingImage && (
        <Dialog open={!!viewingImage} onOpenChange={() => setViewingImage(null)}>
            <DialogContent className="max-w-3xl w-full p-0">
                <DialogTitle className="sr-only">{viewingImage.alt}</DialogTitle>
                <Image
                    src={viewingImage.src}
                    alt={viewingImage.alt}
                    width={1200}
                    height={1600}
                    className="w-full h-auto object-contain rounded-lg"
                />
            </DialogContent>
        </Dialog>
      )}
    </section>
  );
}

function ImageForm({ image, onSave }: { image: GalleryImage | null, onSave: (data: z.infer<typeof imageSchema>) => void }) {
    const form = useForm<z.infer<typeof imageSchema>>({
        resolver: zodResolver(imageSchema),
        defaultValues: image ? {...image, notify: false} : { src: "", alt: "", hint: "", notify: false }
    });

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSave)} className="space-y-4">
                <FormField control={form.control} name="src" render={({ field }) => (
                    <FormItem><FormLabel>URL de la Imagen</FormLabel><FormControl><Input placeholder="https://picsum.photos/seed/nueva/600/800" {...field} /></FormControl><FormMessage /></FormItem>
                )}/>
                <FormField control={form.control} name="alt" render={({ field }) => (
                    <FormItem><FormLabel>Texto Alternativo (Descripción)</FormLabel><FormControl><Input placeholder="Un hermoso jarrón" {...field} /></FormControl><FormMessage /></FormItem>
                )}/>
                <FormField control={form.control} name="hint" render={({ field }) => (
                    <FormItem><FormLabel>Pista para IA (opcional, 1-2 palabras)</FormLabel><FormControl><Input placeholder="diseño de interiores" {...field} /></FormControl><FormMessage /></FormItem>
                )}/>
                {!image && (
                  <FormField
                    control={form.control}
                    name="notify"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-center space-x-3 space-y-0 rounded-md border p-4">
                        <FormControl>
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
                        </FormControl>
                        <div className="space-y-1 leading-none">
                          <FormLabel>
                            Notificar a los usuarios sobre esta nueva imagen
                          </FormLabel>
                        </div>
                      </FormItem>
                    )}
                  />
                )}
                <div className="flex justify-end pt-4">
                    <Button type="submit">{image ? "Guardar Cambios" : "Añadir Imagen"}</Button>
                </div>
            </form>
        </Form>
    )
}
