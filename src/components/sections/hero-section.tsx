"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { SiteContent } from "@/lib/types";

type HeroSectionProps = {
  content: SiteContent['hero'];
  isAdmin: boolean;
  updateContent: (path: string, value: any) => void;
};

export default function HeroSection({ content, isAdmin, updateContent }: HeroSectionProps) {
  return (
    <section className="relative h-screen w-full flex items-center justify-center text-center text-white">
      <Image
        src={content.image.src}
        alt={content.image.alt}
        fill
        className="object-cover"
        priority
        data-ai-hint={content.image.hint}
      />
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative z-10 p-4 max-w-3xl flex flex-col items-center">
        {isAdmin ? (
          <Input
            defaultValue={content.headline}
            onBlur={(e) => updateContent('hero.headline', e.target.value)}
            className="text-4xl md:text-6xl font-bold tracking-tight bg-transparent border-dashed text-center h-auto py-2 text-white font-headline"
          />
        ) : (
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight font-headline">
            {content.headline}
          </h1>
        )}
        {isAdmin ? (
          <Input
            defaultValue={content.subheadline}
            onBlur={(e) => updateContent('hero.subheadline', e.target.value)}
            className="mt-4 text-lg md:text-xl text-primary-foreground/80 bg-transparent border-dashed text-center h-auto py-2"
          />
        ) : (
          <p className="mt-4 text-lg md:text-xl text-primary-foreground/80">
            {content.subheadline}
          </p>
        )}
        {isAdmin && (
          <div className="mt-4 w-full max-w-md">
            <Input
                defaultValue={content.image.src}
                onBlur={(e) => updateContent('hero.image.src', e.target.value)}
                className="bg-transparent border-dashed text-center h-auto py-2 text-white text-xs"
                placeholder="Enter new image URL"
            />
          </div>
        )}
        <Button asChild size="lg" className="mt-8 bg-accent hover:bg-accent/90">
          <a href="#services">Explore Our Services</a>
        </Button>
      </div>
    </section>
  );
}
