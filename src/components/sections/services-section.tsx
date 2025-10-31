
"use client";

import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { AnimateOnScroll } from "@/components/animate-on-scroll";
import { Button } from "@/components/ui/button";
import { Instagram, Facebook, MessageCircle, Plus, Trash, Edit } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useState } from "react";
import type { Service } from "@/lib/types";
import type { useSiteContent } from "@/hooks/use-site-content";
import { Textarea } from "@/components/ui/textarea";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { SectionTitle } from "../ui/section-title";
import { Checkbox } from "../ui/checkbox";

type ServicesSectionProps = {
  context: ReturnType<typeof useSiteContent>;
};

const serviceSchema = z.object({
  name: z.string().min(1, "El nombre es requerido"),
  shortDescription: z.string().min(1, "La descripción corta es requerida"),
  description: z.string().min(1, "La descripción es requerida"),
  price: z.string().min(1, "El precio es requerido"),
  image: z.string().url("Se requiere una URL de imagen válida"),
  notify: z.boolean().default(false),
});

export default function ServicesSection({ context }: ServicesSectionProps) {
  const { siteContent, isAdmin, addService, updateService, deleteService } = context;
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [editingService, setEditingService] = useState<Service | null>(null);

  const handleOpenForm = (service: Service | null = null) => {
    setEditingService(service);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setEditingService(null);
    setIsFormOpen(false);
  };

  const handleOpenDetails = (service: Service) => {
    setSelectedService(service);
    setIsDetailOpen(true);
  };

  return (
    <section id="services">
      <AnimateOnScroll className="text-center mb-12">
        <SectionTitle
          title="Nuestros Servicios"
          subtitle="Ofrecemos una gama de servicios diseñados para aportar un toque de elegancia majestuosa a tu vida y marca."
        />
      </AnimateOnScroll>
      
      <Carousel
        opts={{
          align: "start",
          loop: true,
        }}
        className="w-full max-w-5xl mx-auto"
      >
        <CarouselContent>
          {siteContent!.services.map((service, index) => (
            <CarouselItem key={service.id} className="md:basis-1/2 lg:basis-1/3">
              <div className="p-1 h-full">
                <Card className="h-full flex flex-col overflow-hidden group shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <div className="relative aspect-[4/3] w-full">
                    <Image
                      src={service.image}
                      alt={service.name}
                      fill
                      loading="lazy"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-4 left-4 text-white">
                      <h3 className="font-headline text-2xl font-semibold">{service.name}</h3>
                    </div>
                    {isAdmin && (
                      <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button variant="secondary" size="icon" className="h-8 w-8" onClick={() => handleOpenForm(service)}>
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="destructive" size="icon" className="h-8 w-8" onClick={() => deleteService(service.id)}>
                          <Trash className="h-4 w-4" />
                        </Button>
                      </div>
                    )}
                  </div>
                  <CardContent className="flex-grow flex flex-col justify-between p-6">
                    <p className="text-muted-foreground mb-4">{service.shortDescription}</p>
                    <Button onClick={() => handleOpenDetails(service)} className="w-full bg-accent hover:bg-accent/90">
                      Ver más info
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="ml-8" />
        <CarouselNext className="mr-8" />
      </Carousel>

      {isAdmin && (
        <div className="text-center mt-12">
            <Button onClick={() => handleOpenForm()}>
              <Plus className="mr-2 h-4 w-4" /> Añadir Servicio
            </Button>
        </div>
      )}
      
      {isAdmin && (
        <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editingService ? "Editar Servicio" : "Añadir Servicio"}</DialogTitle>
            </DialogHeader>
            <ServiceForm 
                service={editingService} 
                onSave={(data) => {
                    if (editingService) {
                        updateService({ ...editingService, ...data }, data.notify);
                    } else {
                        addService(data, data.notify);
                    }
                    handleCloseForm();
                }}
                onClose={handleCloseForm}
            />
          </DialogContent>
        </Dialog>
      )}

      {selectedService && (
        <Dialog open={isDetailOpen} onOpenChange={setIsDetailOpen}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle className="font-headline text-2xl text-primary">{selectedService.name}</DialogTitle>
              <DialogDescription className="text-lg font-semibold">{selectedService.price}</DialogDescription>
            </DialogHeader>
            <div className="py-4 space-y-4">
              <p className="text-muted-foreground">{selectedService.description}</p>
            </div>
            <DialogFooter className="flex-col items-center gap-2">
                <p className="text-sm font-medium">Contáctanos:</p>
                <div className="flex gap-4">
                    <Button variant="outline" size="icon" asChild>
                        <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer"><MessageCircle className="text-green-500" /></a>
                    </Button>
                    <Button variant="outline" size="icon" asChild>
                        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"><Instagram className="text-pink-500" /></a>
                    </Button>
                    <Button variant="outline" size="icon" asChild>
                        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"><Facebook className="text-blue-600" /></a>
                    </Button>
                </div>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </section>
  );
}

function ServiceForm({ service, onSave, onClose }: { service: Service | null, onSave: (data: z.infer<typeof serviceSchema>) => void, onClose: () => void }) {
    const form = useForm<z.infer<typeof serviceSchema>>({
        resolver: zodResolver(serviceSchema),
        defaultValues: service ? {...service, notify: false} : { name: "", shortDescription: "", description: "", price: "", image: "", notify: false }
    });

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSave)} className="space-y-4">
                <FormField control={form.control} name="name" render={({ field }) => (
                    <FormItem><FormLabel>Nombre</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                )}/>
                <FormField control={form.control} name="shortDescription" render={({ field }) => (
                    <FormItem><FormLabel>Descripción Corta</FormLabel><FormControl><Textarea {...field} rows={2} /></FormControl><FormMessage /></FormItem>
                )}/>
                 <FormField control={form.control} name="description" render={({ field }) => (
                    <FormItem><FormLabel>Descripción Completa</FormLabel><FormControl><Textarea {...field} rows={4} /></FormControl><FormMessage /></FormItem>
                )}/>
                 <FormField control={form.control} name="price" render={({ field }) => (
                    <FormItem><FormLabel>Precio</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                )}/>
                 <FormField control={form.control} name="image" render={({ field }) => (
                    <FormItem><FormLabel>URL de la Imagen</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                )}/>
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
                          Notificar a los usuarios sobre este {service ? 'cambio' : 'nuevo servicio'}
                        </FormLabel>
                      </div>
                    </FormItem>
                  )}
                />
                <div className="flex justify-end gap-2 pt-4">
                    <Button type="button" variant="ghost" onClick={onClose}>Cancelar</Button>
                    <Button type="submit">Guardar</Button>
                </div>
            </form>
        </Form>
    )
}
