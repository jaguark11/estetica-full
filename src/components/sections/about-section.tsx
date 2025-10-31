"use client";

import { Textarea } from "@/components/ui/textarea";
import { AnimateOnScroll } from "@/components/animate-on-scroll";
import type { SiteContent } from "@/lib/types";
import { Input } from "@/components/ui/input";

type AboutSectionProps = {
  content: SiteContent['about'];
  isAdmin: boolean;
  updateContent: (path: string, value: any) => void;
};

export default function AboutSection({ content, isAdmin, updateContent }: AboutSectionProps) {
  return (
    <section id="about" className="text-center max-w-3xl mx-auto">
      <AnimateOnScroll>
        {isAdmin ? (
          <Input
            defaultValue={content.title}
            onBlur={(e) => updateContent('about.title', e.target.value)}
            className="text-3xl md:text-4xl font-bold tracking-tight mb-6 font-headline text-center bg-transparent border-dashed h-auto py-2"
          />
        ) : (
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6 font-headline">
            {content.title}
          </h2>
        )}
      </AnimateOnScroll>
      <AnimateOnScroll delay="0.2s">
        {isAdmin ? (
          <Textarea
            defaultValue={content.paragraph1}
            onBlur={(e) => updateContent('about.paragraph1', e.target.value)}
            className="text-lg text-muted-foreground mb-4 bg-transparent border-dashed text-center"
            rows={4}
          />
        ) : (
          <p className="text-lg text-muted-foreground mb-4">{content.paragraph1}</p>
        )}
      </AnimateOnScroll>
      <AnimateOnScroll delay="0.4s">
        {isAdmin ? (
          <Textarea
            defaultValue={content.paragraph2}
            onBlur={(e) => updateContent('about.paragraph2', e.target.value)}
            className="text-lg text-muted-foreground bg-transparent border-dashed text-center"
            rows={4}
          />
        ) : (
          <p className="text-lg text-muted-foreground">{content.paragraph2}</p>
        )}
      </AnimateOnScroll>
    </section>
  );
}
