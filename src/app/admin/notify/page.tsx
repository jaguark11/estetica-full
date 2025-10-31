
'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { getFunctions, httpsCallable } from 'firebase/functions';
import { app } from '@/lib/firebase'; // Asegúrate que tu archivo de config exporta 'app'
import { useSiteContent } from '@/hooks/use-site-content';
import { useRouter } from 'next/navigation';
import { Loader2, AlertTriangle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const functions = getFunctions(app);
const notifyUsers = httpsCallable(functions, 'notifyUsers');

const notificationSchema = z.object({
  title: z.string().min(5, 'El título debe tener al menos 5 caracteres.'),
  excerpt: z.string().min(10, 'El extracto debe tener al menos 10 caracteres.'),
  url: z.string().url('Debe ser una URL válida.'),
  contentId: z.string().min(1, 'El ID de contenido es requerido.'),
});

type NotificationFormData = z.infer<typeof notificationSchema>;

export default function NotifyAdminPage() {
  const { currentUser, isAdmin, isLoading: isAuthLoading } = useSiteContent();
  const router = useRouter();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<NotificationFormData>({
    resolver: zodResolver(notificationSchema),
    defaultValues: {
      title: '',
      excerpt: '',
      url: '',
      contentId: '',
    },
  });

  const onSubmit = async (data: NotificationFormData) => {
    setIsSubmitting(true);
    toast({ title: 'Enviando notificaciones...', description: 'Este proceso puede tardar unos minutos.' });
    try {
      const result = await notifyUsers(data);
      const resultData = result.data as { count: number; errors: any[] };
      
      let description = `${resultData.count} usuarios han sido notificados en la campanita.`;
      if (resultData.errors.length > 0) {
        description += ` Se encontraron ${resultData.errors.length} errores al procesar los correos. Revisa los logs de la Cloud Function.`;
      }
      
      toast({
        title: '¡Proceso Completado!',
        description: description,
        variant: resultData.errors.length > 0 ? 'default' : 'default', // Could be different
        duration: 9000,
      });
      form.reset();

    } catch (error: any) {
      console.error('Error al llamar a la Cloud Function:', error);
      toast({
        title: 'Error al notificar',
        description: error.message || 'Ocurrió un error inesperado.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isAuthLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }
  
  if (!currentUser || !isAdmin) {
    // Redirige si no es admin. Usamos un effect para evitar errores de renderizado en servidor.
    if (typeof window !== 'undefined') {
        router.push('/');
    }
    return null;
  }

  return (
    <div className="container mx-auto py-12">
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle>Notificar a los Usuarios</CardTitle>
          <CardDescription>
            Envía una notificación por correo y a la campanita del sitio sobre nuevo contenido.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Alert className="mb-6 border-yellow-500/50 text-yellow-700 dark:border-yellow-500/50 dark:text-yellow-400 [&>svg]:text-yellow-600 dark:[&>svg]:text-yellow-400">
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle>Configuración de Correo Requerida</AlertTitle>
            <AlertDescription>
              La función de envío de correos masivos depende de la extensión <strong>Trigger Email</strong> de Firebase, una mejora que será agregada próximamente a la página. Si no está instalada y configurada, las notificaciones solo se enviarán a la campanita del sitio.
            </AlertDescription>
          </Alert>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Título de la Notificación</FormLabel>
                    <FormControl>
                      <Input placeholder="Ej: ¡Nuevo tratamiento facial disponible!" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="excerpt"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Extracto (para el correo)</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Un breve resumen del nuevo contenido..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="url"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>URL del Contenido</FormLabel>
                    <FormControl>
                      <Input placeholder="https://tu-sitio.com/servicios/nuevo-tratamiento" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="contentId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>ID del Contenido</FormLabel>
                    <FormControl>
                      <Input placeholder="Ej: service-12345" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isSubmitting} className="w-full">
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Enviando...
                  </>
                ) : (
                  'Notificar a todos los usuarios'
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
