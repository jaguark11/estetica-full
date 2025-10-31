"use client";

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { AnimateOnScroll } from "@/components/animate-on-scroll";
import { Button } from "@/components/ui/button";
import { Plus, Trash, Edit } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useState } from "react";
import type { Service } from "@/lib/types";
import type { useSiteContent } from "@/hooks/use-site-content";
import { Textarea } from "@/components/ui/textarea";

type ServicesSectionProps = {
  context: ReturnType<typeof useSiteContent>;
};

const serviceSchema = z.object({
  name: z.string().min(1, "Name is required"),
  description: z.string().min(1, "Description is required"),
  price: z.string().min(1, "Price is required"),
});

export default function ServicesSection({ context }: ServicesSectionProps) {
  const { siteContent, isAdmin, addService, updateService, deleteService } = context;
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);

  const handleOpenDialog = (service: Service | null = null) => {
    setEditingService(service);
    setIsDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setEditingService(null);
    setIsDialogOpen(false);
  };

  return (
    <section id="services">
      <AnimateOnScroll className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight font-headline">Our Services</h2>
        <p className="mt-2 text-lg text-muted-foreground max-w-2xl mx-auto">
          We offer a range of services designed to bring a touch of majestic elegance to your life and brand.
        </p>
      </AnimateOnScroll>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {siteContent!.services.map((service, index) => (
          <AnimateOnScroll key={service.id} delay={`${index * 0.1}s`}>
            <Card className="h-full flex flex-col bg-card/50">
              <CardHeader>
                <CardTitle>{service.name}</CardTitle>
                <CardDescription>{service.price}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <p>{service.description}</p>
              </CardContent>
              {isAdmin && (
                <div className="p-4 border-t flex justify-end gap-2">
                  <Button variant="ghost" size="icon" onClick={() => handleOpenDialog(service)}>
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive" onClick={() => deleteService(service.id)}>
                    <Trash className="h-4 w-4" />
                  </Button>
                </div>
              )}
            </Card>
          </AnimateOnScroll>
        ))}
      </div>

      {isAdmin && (
        <div className="text-center mt-12">
            <Button onClick={() => handleOpenDialog()}>
              <Plus className="mr-2 h-4 w-4" /> Add Service
            </Button>
        </div>
      )}
      
      {isAdmin && (
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editingService ? "Edit Service" : "Add Service"}</DialogTitle>
            </DialogHeader>
            <ServiceForm 
                service={editingService} 
                onSave={(data) => {
                    if (editingService) {
                        updateService({ ...editingService, ...data });
                    } else {
                        addService(data);
                    }
                    handleCloseDialog();
                }}
                onClose={handleCloseDialog}
            />
          </DialogContent>
        </Dialog>
      )}
    </section>
  );
}

function ServiceForm({ service, onSave, onClose }: { service: Service | null, onSave: (data: z.infer<typeof serviceSchema>) => void, onClose: () => void }) {
    const form = useForm<z.infer<typeof serviceSchema>>({
        resolver: zodResolver(serviceSchema),
        defaultValues: service || { name: "", description: "", price: "" }
    });

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSave)} className="space-y-4">
                <FormField control={form.control} name="name" render={({ field }) => (
                    <FormItem><FormLabel>Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                )}/>
                 <FormField control={form.control} name="description" render={({ field }) => (
                    <FormItem><FormLabel>Description</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>
                )}/>
                 <FormField control={form.control} name="price" render={({ field }) => (
                    <FormItem><FormLabel>Price</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                )}/>
                <div className="flex justify-end gap-2 pt-4">
                    <Button type="button" variant="ghost" onClick={onClose}>Cancel</Button>
                    <Button type="submit">Save</Button>
                </div>
            </form>
        </Form>
    )
}
