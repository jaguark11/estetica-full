"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { SiteContent } from "@/lib/types";
import { AnimateOnScroll } from "../animate-on-scroll";
import { Facebook, Instagram, MessageCircle, Phone } from "lucide-react";
import { Logo } from "../ui/logo";

type CtaSectionProps = {
  content: SiteContent['cta'];
  isAdmin: boolean;
  updateContent: (path: string, value: any) => void;
};

export default function CtaSection({ content, isAdmin, updateContent }: CtaSectionProps) {
  return (
    <section id="contact" className="relative py-20 sm:py-32 w-full flex items-center justify-center text-center rounded-2xl overflow-hidden">
      <Image
        src={content.image.src}
        alt={content.image.alt}
        fill
        className="object-cover"
        data-ai-hint={content.image.hint}
      />
      <div className="absolute inset-0 bg-black/60" />
      <AnimateOnScroll className="relative z-10 p-8 sm:p-12 md:p-16 w-full flex flex-col items-center bg-background/80 backdrop-blur-sm rounded-xl shadow-2xl max-w-4xl">
        
        <Logo className="h-16 w-auto mb-4 text-primary" />
        
        {isAdmin ? (
          <Input
            defaultValue={content.headline}
            onBlur={(e) => updateContent('cta.headline', e.target.value)}
            className="text-3xl md:text-4xl font-bold tracking-tight bg-transparent border-dashed text-center h-auto py-2 text-foreground font-headline"
          />
        ) : (
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight font-headline">
            {content.headline}
          </h2>
        )}

        {isAdmin ? (
          <Input
            defaultValue={content.subheadline}
            onBlur={(e) => updateContent('cta.subheadline', e.target.value)}
            className="mt-4 text-base text-muted-foreground bg-transparent border-dashed text-center h-auto py-2"
          />
        ) : (
          <p className="mt-4 text-base text-muted-foreground max-w-2xl mx-auto">
            {content.subheadline}
          </p>
        )}
        
        <div className="flex flex-wrap items-center justify-center gap-3 mt-8">
            <Button asChild size="lg" className="bg-[#25D366] hover:bg-[#25D366]/90 text-white">
                <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer"><MessageCircle className="h-5 w-5 mr-2 fill-white"/>WhatsApp</a>
            </Button>
             <Button asChild size="lg" className="bg-gradient-to-r from-pink-500 to-yellow-500 hover:opacity-90 text-white">
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"><Instagram className="h-5 w-5 mr-2"/>Instagram</a>
            </Button>
            <Button asChild size="lg" className="bg-[#1877F2] hover:bg-[#1877F2]/90 text-white">
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"><Facebook className="h-5 w-5 mr-2 fill-white"/>Facebook</a>
            </Button>
             <Button asChild size="lg" className="bg-amber-500 hover:bg-amber-500/90 text-white">
                <a href="tel:+1234567890"><Phone className="h-5 w-5 mr-2 fill-white"/>Llamar</a>
            </Button>
        </div>

        {isAdmin && (
          <div className="mt-6 w-full max-w-md">
            <Input
                defaultValue={content.image.src}
                onBlur={(e) => updateContent('cta.image.src', e.target.value)}
                className="bg-white/10 border-dashed text-center h-auto py-2 text-white text-xs placeholder-white/50"
                placeholder="Ingresar nueva URL de imagen de fondo"
            />
          </div>
        )}
      </AnimateOnScroll>
    </section>
  );
}
