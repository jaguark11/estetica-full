import { Flower2 } from "lucide-react";

type SectionTitleProps = {
  title: string;
  subtitle?: string;
  className?: string;
};

export function SectionTitle({ title, subtitle, className }: SectionTitleProps) {
  return (
    <div className={`relative text-center mb-20 ${className}`}>
        <div className="relative inline-block bg-primary/20 py-4 px-10 rounded-lg">
            <div className="absolute -top-3 -left-4 -rotate-12">
                <Flower2 className="w-8 h-8 text-primary/70" />
            </div>
            <div className="absolute -top-2 -right-4 rotate-12">
                <Flower2 className="w-6 h-6 text-primary/50" />
            </div>

            <h2 className="text-3xl md:text-4xl font-bold tracking-tight font-headline text-primary-foreground bg-primary py-2 px-8 rounded shadow-lg">
                {title}
            </h2>

            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-48 h-8 bg-primary/10 rounded-full blur-md"></div>
        </div>
        {subtitle && <p className="mt-8 text-lg text-muted-foreground max-w-3xl mx-auto">{subtitle}</p>}
    </div>
  );
}
