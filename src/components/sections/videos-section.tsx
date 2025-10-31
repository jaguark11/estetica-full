
"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimateOnScroll } from "@/components/animate-on-scroll";
import { Button } from "@/components/ui/button";
import { Plus, Trash, Edit, PlayCircle, ExternalLink } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import type { useSiteContent } from "@/hooks/use-site-content";
import type { Video } from "@/lib/types";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import { SectionTitle } from "../ui/section-title";
import { Checkbox } from "../ui/checkbox";

type VideosSectionProps = {
  context: ReturnType<typeof useSiteContent>;
};

const videoSchema = z.object({
  title: z.string().min(1, "El título es requerido."),
  videoUrl: z.string().url("Debe ser una URL de video válida (p. ej., enlace de inserción de YouTube)."),
  thumbnailUrl: z.string().url("Debe ser una URL de miniatura válida."),
  hint: z.string().optional(),
  notify: z.boolean().default(false),
});

export default function VideosSection({ context }: VideosSectionProps) {
  const { siteContent, isAdmin, addVideo, updateVideo, deleteVideo } = context;
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingVideo, setEditingVideo] = useState<Video | null>(null);
  const [playingVideo, setPlayingVideo] = useState<Video | null>(null);
  const [viewingThumbnail, setViewingThumbnail] = useState<Video | null>(null);


  const handleOpenForm = (video: Video | null = null) => {
    setEditingVideo(video);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setEditingVideo(null);
    setIsFormOpen(false);
  };
  
  const handleCardClick = (video: Video) => {
    const isYoutubeVideo = video.videoUrl.includes('youtube.com') || video.videoUrl.includes('youtu.be');
    if (isYoutubeVideo) {
      setPlayingVideo(video);
    } else {
      setViewingThumbnail(video);
    }
  };


  return (
    <section id="videos">
      <AnimateOnScroll className="text-center mb-12">
        <SectionTitle
          title="Videos"
          subtitle="Mira nuestras historias, tutoriales y contenido detrás de cámaras."
        />
      </AnimateOnScroll>

      <Carousel
        opts={{
          align: "start",
          loop: siteContent!.videos.length > 2,
        }}
        className="w-full max-w-5xl mx-auto"
      >
        <CarouselContent>
          {siteContent!.videos.map((video) => (
            <CarouselItem key={video.id} className="md:basis-1/2 lg:basis-1/3">
              <div className="p-1 h-full">
                <Card className="overflow-hidden group shadow-lg h-full">
                  <CardContent className="p-0">
                    <div
                      className="relative aspect-video w-full cursor-pointer"
                      onClick={() => handleCardClick(video)}
                    >
                      <Image
                        src={video.thumbnailUrl}
                        alt={video.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        data-ai-hint={video.hint}
                      />
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                        <PlayCircle className="h-16 w-16 text-white/80 group-hover:text-white transition-colors" />
                      </div>
                      {isAdmin && (
                        <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                          <Button variant="secondary" size="icon" className="h-8 w-8" onClick={(e) => { e.stopPropagation(); handleOpenForm(video); }}>
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="destructive" size="icon" className="h-8 w-8" onClick={(e) => { e.stopPropagation(); deleteVideo(video.id); }}>
                            <Trash className="h-4 w-4" />
                          </Button>
                        </div>
                      )}
                    </div>
                    <div className="p-4">
                      <p className="font-semibold truncate">{video.title}</p>
                    </div>
                  </CardContent>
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
            <Plus className="mr-2 h-4 w-4" /> Añadir Video
          </Button>
        </div>
      )}

      {isAdmin && (
        <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editingVideo ? "Editar Video" : "Añadir Nuevo Video"}</DialogTitle>
            </DialogHeader>
            <VideoForm
              video={editingVideo}
              onSave={(data) => {
                const fullData = { ...data, hint: data.hint || 'miniatura de video' };
                if (editingVideo) {
                  updateVideo({ ...editingVideo, ...fullData }, data.notify);
                } else {
                  addVideo(fullData, data.notify);
                }
                handleCloseForm();
              }}
            />
          </DialogContent>
        </Dialog>
      )}

      {playingVideo && (
        <Dialog open={!!playingVideo} onOpenChange={() => setPlayingVideo(null)}>
          <DialogContent className="max-w-4xl w-full p-0">
            <DialogTitle className="sr-only">{playingVideo.title}</DialogTitle>
            <div className="aspect-video">
              <iframe
                width="100%"
                height="100%"
                src={playingVideo.videoUrl.replace("watch?v=", "embed/")}
                title={playingVideo.title}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {viewingThumbnail && (
        <Dialog open={!!viewingThumbnail} onOpenChange={() => setViewingThumbnail(null)}>
          <DialogContent className="max-w-3xl w-full">
            <DialogHeader>
              <DialogTitle>{viewingThumbnail.title}</DialogTitle>
              <DialogDescription>
                Este video se abrirá en una nueva pestaña.
              </DialogDescription>
            </DialogHeader>
            <div className="relative aspect-video w-full my-4">
               <Image
                  src={viewingThumbnail.thumbnailUrl}
                  alt={viewingThumbnail.title}
                  fill
                  className="object-cover rounded-md"
                />
            </div>
            <DialogFooter>
                <Button asChild>
                    <a href={viewingThumbnail.videoUrl} target="_blank" rel="noopener noreferrer">
                        Ver Video <ExternalLink className="ml-2 h-4 w-4"/>
                    </a>
                </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </section>
  );
}

function VideoForm({
  video,
  onSave,
}: {
  video: Video | null;
  onSave: (data: z.infer<typeof videoSchema>) => void;
}) {
  const form = useForm<z.infer<typeof videoSchema>>({
    resolver: zodResolver(videoSchema),
    defaultValues: video ? {...video, notify: false} : { title: "", videoUrl: "", thumbnailUrl: "", hint: "", notify: false },
  });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSave)} className="space-y-4">
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Título</FormLabel>
              <FormControl>
                <Input placeholder="Ej., La Historia de Nuestra Marca" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="videoUrl"
          render={({ field }) => (
            <FormItem>
              <FormLabel>URL del Video (YouTube, Instagram, etc.)</FormLabel>
              <FormControl>
                <Input placeholder="https://..." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="thumbnailUrl"
          render={({ field }) => (
            <FormItem>
              <FormLabel>URL de la Miniatura</FormLabel>
              <FormControl>
                <Input placeholder="https://..." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="hint"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Pista de IA para miniatura (opcional, 1-2 palabras)</FormLabel>
              <FormControl>
                <Input placeholder="toma cinemática" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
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
                    Notificar a los usuarios sobre este {video ? 'cambio' : 'nuevo video'}
                  </FormLabel>
                </div>
              </FormItem>
            )}
          />
        <div className="flex justify-end pt-4">
          <Button type="submit">{video ? "Guardar Cambios" : "Añadir Video"}</Button>
        </div>
      </form>
    </Form>
  );
}
