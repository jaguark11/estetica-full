import { Ornament } from "./ornament";

type SectionTitleProps = {
  title: string;
  subtitle?: string;
  className?: string;
};

export function SectionTitle({ title, subtitle, className }: SectionTitleProps) {
  return (
    <div className={`text-center mb-12 ${className}`}>
        <div className="flex justify-center items-center mb-4">
            <Ornament className="w-24 text-primary/50" />
        </div>
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight font-headline">{title}</h2>
        {subtitle && <p className="mt-2 text-lg text-muted-foreground max-w-2xl mx-auto">{subtitle}</p>}
    </div>
  );
}
