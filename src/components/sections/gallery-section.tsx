"use client";

import Image from "next/image";
import { AnimateOnScroll } from "@/components/animate-on-scroll";
import { Button } from "@/components/ui/button";
import { Plus, Trash } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useState } from "react";
import type { useSiteContent } from "@/hooks/use-site-content";

type GallerySectionProps = {
  context: ReturnType<typeof useSiteContent>;
};

const imageSchema = z.object({
    src: z.string().url("Must be a valid URL."),
    alt: z.string().min(1, "Alt text is required."),
    hint: z.string().optional(),
});

export default function GallerySection({ context }: GallerySectionProps) {
  const { siteContent, isAdmin, addGalleryImage, deleteGalleryImage } = context;
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  return (
    <section id="gallery">
      <AnimateOnScroll className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight font-headline">Gallery</h2>
        <p className="mt-2 text-lg text-muted-foreground max-w-2xl mx-auto">
          A curated collection of moments and designs that embody our aesthetic.
        </p>
      </AnimateOnScroll>
      <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
        {siteContent!.gallery.map((image, index) => (
          <AnimateOnScroll key={image.id} delay={`${index * 0.05}s`}>
            <div className="relative group overflow-hidden rounded-lg">
                <Image
                    src={image.src}
                    alt={image.alt}
                    width={600}
                    height={800}
                    className="w-full h-auto object-cover"
                    data-ai-hint={image.hint}
                />
                {isAdmin && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button variant="destructive" size="icon" onClick={() => deleteGalleryImage(image.id)}>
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
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" /> Add Image
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Image</DialogTitle>
              </DialogHeader>
              <ImageForm onSave={(data) => {
                  addGalleryImage({...data, hint: data.hint || 'custom image'});
                  setIsDialogOpen(false);
              }}/>
            </DialogContent>
          </Dialog>
        </div>
      )}
    </section>
  );
}

function ImageForm({ onSave }: { onSave: (data: z.infer<typeof imageSchema>) => void }) {
    const form = useForm<z.infer<typeof imageSchema>>({
        resolver: zodResolver(imageSchema),
        defaultValues: { src: "", alt: "", hint: "" }
    });

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSave)} className="space-y-4">
                <FormField control={form.control} name="src" render={({ field }) => (
                    <FormItem><FormLabel>Image URL</FormLabel><FormControl><Input placeholder="https://picsum.photos/seed/new/600/800" {...field} /></FormControl><FormMessage /></FormItem>
                )}/>
                <FormField control={form.control} name="alt" render={({ field }) => (
                    <FormItem><FormLabel>Alt Text (Description)</FormLabel><FormControl><Input placeholder="A beautiful vase" {...field} /></FormControl><FormMessage /></FormItem>
                )}/>
                <FormField control={form.control} name="hint" render={({ field }) => (
                    <FormItem><FormLabel>AI Hint (optional, 1-2 words)</FormLabel><FormControl><Input placeholder="interior design" {...field} /></FormControl><FormMessage /></FormItem>
                )}/>
                <div className="flex justify-end pt-4">
                    <Button type="submit">Add Image</Button>
                </div>
            </form>
        </Form>
    )
}
