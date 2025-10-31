
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AnimateOnScroll } from "@/components/animate-on-scroll";
import { Button } from "@/components/ui/button";
import { Star, Trash } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useState } from "react";
import type { useSiteContent } from "@/hooks/use-site-content";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";

type ReviewsSectionProps = {
  context: ReturnType<typeof useSiteContent>;
  onLoginRequest: () => void;
};

const reviewSchema = z.object({
  comment: z.string().min(10, "La reseña debe tener al menos 10 caracteres.").max(500, "La reseña debe tener menos de 500 caracteres."),
  rating: z.number().min(1, "La calificación es requerida.").max(5),
});

export default function ReviewsSection({ context, onLoginRequest }: ReviewsSectionProps) {
  const { siteContent, currentUser, isAdmin, addReview, deleteReview } = context;

  const handleLeaveReviewClick = () => {
    if (!currentUser) {
      onLoginRequest();
    }
  };

  return (
    <section id="reviews">
      <AnimateOnScroll className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight font-headline">Testimonios</h2>
        <p className="mt-2 text-lg text-muted-foreground max-w-2xl mx-auto">
          Escucha a nuestra comunidad de conocedores y colaboradores.
        </p>
      </AnimateOnScroll>
      
      {currentUser && <ReviewForm addReview={addReview} />}

      <AnimateOnScroll className="mt-12">
        {siteContent!.reviews.length > 0 ? (
          <Carousel
            opts={{
              align: "start",
              loop: siteContent!.reviews.length > 1,
            }}
            className="w-full max-w-3xl mx-auto"
          >
            <CarouselContent>
              {siteContent!.reviews.map((review) => (
                <CarouselItem key={review.id} className="md:basis-1/1">
                  <div className="p-1">
                    <Card className="relative group bg-card/50">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <Avatar>
                                    <AvatarImage src={review.authorImage} alt={review.authorName} />
                                    <AvatarFallback>{review.authorName[0]}</AvatarFallback>
                                </Avatar>
                                <div>
                                    <CardTitle className="text-base">{review.authorName}</CardTitle>
                                    <div className="flex items-center gap-1 mt-1">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} className={cn("h-5 w-5", i < review.rating ? "text-primary fill-primary" : "text-muted-foreground/50")} />
                                    ))}
                                    </div>
                                </div>
                            </div>
                            {isAdmin && (
                                <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => deleteReview(review.id)}>
                                    <Trash className="h-4 w-4" />
                                </Button>
                            )}
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-muted-foreground italic">"{review.comment}"</p>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            {siteContent!.reviews.length > 1 && (
                <>
                    <CarouselPrevious className="-left-4 sm:-left-12" />
                    <CarouselNext className="-right-4 sm:-right-12" />
                </>
            )}
          </Carousel>
        ) : (
          <AnimateOnScroll>
            <div className="text-center pt-8">
              {!currentUser ? (
                <>
                  <p className="text-muted-foreground mb-4">Sé el primero en dejar una reseña.</p>
                  <Button onClick={handleLeaveReviewClick}>Dejar una Reseña</Button>
                </>
              ) : (
                <p className="text-muted-foreground">Sé el primero en dejar una reseña.</p>
              )}
            </div>
          </AnimateOnScroll>
        )}
      </AnimateOnScroll>
    </section>
  );
}

function ReviewForm({ addReview }: { addReview: (data: z.infer<typeof reviewSchema>) => { success: boolean; message: string }}) {
    const { toast } = useToast();
    const [rating, setRating] = useState(0);
    const [hoverRating, setHoverRating] = useState(0);

    const form = useForm<z.infer<typeof reviewSchema>>({
        resolver: zodResolver(reviewSchema),
        defaultValues: { comment: "", rating: 0 }
    });

    function onSubmit(values: z.infer<typeof reviewSchema>) {
        if (values.rating === 0) {
            form.setError("rating", { type: "manual", message: "Por favor, selecciona una calificación." });
            return;
        }
        const result = addReview(values);
        toast({
            title: result.success ? "Éxito" : "Error",
            description: result.message,
            variant: result.success ? "default" : "destructive",
        });
        if (result.success) {
            form.reset();
            setRating(0);
        }
    }

    return (
        <AnimateOnScroll>
            <Card className="max-w-3xl mx-auto mb-12">
                <CardHeader>
                    <CardTitle>Dejar una Reseña</CardTitle>
                </CardHeader>
                <CardContent>
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                            <FormField
                                control={form.control}
                                name="rating"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Calificación</FormLabel>
                                        <FormControl>
                                            <div className="flex items-center gap-1">
                                                {[...Array(5)].map((_, i) => (
                                                    <Star
                                                        key={i}
                                                        className={cn("h-6 w-6 cursor-pointer transition-colors", (hoverRating || rating) > i ? "text-primary fill-primary" : "text-muted-foreground/50")}
                                                        onMouseEnter={() => setHoverRating(i + 1)}
                                                        onMouseLeave={() => setHoverRating(0)}
                                                        onClick={() => {
                                                            const newRating = i + 1;
                                                            setRating(newRating);
                                                            field.onChange(newRating);
                                                        }}
                                                    />
                                                ))}
                                            </div>
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="comment"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Tu Reseña</FormLabel>
                                        <FormControl>
                                            <Textarea placeholder="Comparte tu experiencia..." {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <Button type="submit">Enviar Reseña</Button>
                        </form>
                    </Form>
                </CardContent>
            </Card>
        </AnimateOnScroll>
    );
}
