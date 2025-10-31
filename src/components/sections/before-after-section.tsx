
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
import { useState, useRef, useEffect, useCallback } from "react";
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
import { cn } from "@/lib/utils";

type BeforeAfterSectionProps = {
  context: ReturnType<typeof useSiteContent>;
};

const beforeAfterSchema = z.object({
  title: z.string().min(1, "Title is required."),
  beforeImageSrc: z.string().url("Must be a valid URL."),
  afterImageSrc: z.string().url("Must be a valid URL."),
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
        className="w-full max-w-3xl mx-auto"
      >
        <CarouselContent>
          {siteContent!.beforeAndAfter.map((item, index) => (
            <CarouselItem key={item.id} >
              <div className="p-1 h-full">
                <div className="relative group">
                    <ImageCompareSlider 
                        item={item} 
                    />
                    {isAdmin && (
                        <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity z-20">
                            <Button variant="secondary" size="icon" className="h-8 w-8" onClick={() => handleOpenForm(item)}>
                                <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="destructive" size="icon" className="h-8 w-8" onClick={() => deleteBeforeAfter(item.id)}>
                                <Trash className="h-4 w-4" />
                            </Button>
                        </div>
                    )}
                </div>
                <p className="text-center mt-4 font-semibold text-lg">{item.title}</p>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="-left-4 sm:-left-12" />
        <CarouselNext className="-right-4 sm:-right-12" />
      </Carousel>

      {isAdmin && (
        <div className="text-center mt-12">
            <Button onClick={() => handleOpenForm()}>
              <Plus className="mr-2 h-4 w-4" /> Add Before & After
            </Button>
        </div>
      )}

      {isAdmin && (
        <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editingItem ? "Edit Item" : "Add New Before & After"}</DialogTitle>
            </DialogHeader>
            <BeforeAfterForm
              item={editingItem}
              onSave={(data) => {
                const fullData = {
                  ...data,
                  beforeImage: { src: data.beforeImageSrc, alt: `${data.title} before`, hint: 'woman portrait' },
                  afterImage: { src: data.afterImageSrc, alt: `${data.title} after`, hint: 'woman makeup' },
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

function ImageCompareSlider({ item }: { item: BeforeAfter }) {
    const [sliderPosition, setSliderPosition] = useState(50);
    const containerRef = useRef<HTMLDivElement>(null);

    const handleMove = useCallback((clientX: number) => {
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
        const percent = (x / rect.width) * 100;
        setSliderPosition(percent);
    }, []);

    const handleInteractionStart = (e: React.MouseEvent | React.TouchEvent) => {
        e.stopPropagation(); // Prevents the carousel from moving
        
        const moveHandler = (moveEvent: MouseEvent | TouchEvent) => {
            const clientX = 'touches' in moveEvent ? moveEvent.touches[0].clientX : moveEvent.clientX;
            handleMove(clientX);
        };

        const endHandler = () => {
            window.removeEventListener('mousemove', moveHandler as any);
            window.removeEventListener('mouseup', endHandler);
            window.removeEventListener('touchmove', moveHandler as any);
            window.removeEventListener('touchend', endHandler);
        };

        if ('touches' in e.nativeEvent) {
            window.addEventListener('touchmove', moveHandler as any);
            window.addEventListener('touchend', endHandler);
        } else {
            window.addEventListener('mousemove', moveHandler as any);
            window.addEventListener('mouseup', endHandler);
        }
    };


    return (
        <Card className="overflow-hidden shadow-lg">
            <CardContent className="p-0">
                <div 
                    ref={containerRef} 
                    className="relative w-full aspect-[4/3] select-none overflow-hidden cursor-ew-resize"
                    onMouseDown={handleInteractionStart}
                    onTouchStart={handleInteractionStart}
                >
                    <Image
                        src={item.afterImage.src}
                        alt={item.afterImage.alt}
                        fill
                        className="object-cover pointer-events-none"
                        data-ai-hint={item.afterImage.hint}
                        priority
                    />
                    <div
                        className="absolute top-0 left-0 right-0 bottom-0 w-full aspect-[4/3] select-none overflow-hidden"
                        style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
                    >
                        <Image
                            src={item.beforeImage.src}
                            alt={item.beforeImage.alt}
                            fill
                            className="object-cover pointer-events-none"
                            data-ai-hint={item.beforeImage.hint}
                            priority
                        />
                         <div className="absolute top-2 left-2 bg-black/50 text-white text-xs px-2 py-1 rounded-full pointer-events-none">Antes</div>
                    </div>
                     <div className="absolute top-2 right-2 bg-black/50 text-white text-xs px-2 py-1 rounded-full pointer-events-none">Después</div>

                    <div
                        className="absolute top-0 bottom-0 w-0.5 bg-white/80 pointer-events-none"
                        style={{ left: `${sliderPosition}%` }}
                    >
                        <div
                            className="absolute top-1/2 -translate-y-1/2 -left-4 w-8 h-8 rounded-full bg-white/80 shadow-md flex items-center justify-center backdrop-blur-sm pointer-events-none"
                        >
                            <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7l-4 4m0 0l4 4m-4-4h16m0 0l-4-4m0 0l4 4" /></svg>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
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
                    <FormItem><FormLabel>Title</FormLabel><FormControl><Input placeholder="E.g., Skin Rejuvenation" {...field} /></FormControl><FormMessage /></FormItem>
                )}/>
                <FormField control={form.control} name="beforeImageSrc" render={({ field }) => (
                    <FormItem><FormLabel>Before Image URL</FormLabel><FormControl><Input placeholder="https://..." {...field} /></FormControl><FormMessage /></FormItem>
                )}/>
                <FormField control={form.control} name="afterImageSrc" render={({ field }) => (
                    <FormItem><FormLabel>After Image URL</FormLabel><FormControl><Input placeholder="https://..." {...field} /></FormControl><FormMessage /></FormItem>
                )}/>
                <div className="flex justify-end pt-4">
                    <Button type="submit">{item ? "Save Changes" : "Add Item"}</Button>
                </div>
            </form>
        </Form>
    )
}
