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
import { getFunctions, httpsCallable } from 'firebase/functions';
import { app } from '@/lib/firebase';
import { useSiteContent } from '@/hooks/use-site-content';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';

const functions = getFunctions(app);
const setAdminClaim = httpsCallable(functions, 'setAdminClaim');
const revokeAdminClaim = httpsCallable(functions, 'revokeAdminClaim');

const adminManagementSchema = z.object({
  email: z.string().email('Debe ser una dirección de correo electrónico válida.'),
});

type AdminManagementFormData = z.infer<typeof adminManagementSchema>;

const SUPER_ADMIN_EMAIL = 'kristiandavid2011@gmail.com';

export default function ManageAdminsPage() {
  const { currentUser, isAdmin, isLoading: isAuthLoading } = useSiteContent();
  const router = useRouter();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [actionToConfirm, setActionToConfirm] = useState<'grant' | 'revoke' | null>(null);

  const form = useForm<AdminManagementFormData>({
    resolver: zodResolver(adminManagementSchema),
    defaultValues: {
      email: '',
    },
  });

  const handleAction = async (action: 'grant' | 'revoke') => {
    setIsSubmitting(true);
    const email = form.getValues('email');
    
    if (action === 'revoke' && (email.toLowerCase() === SUPER_ADMIN_EMAIL || email.toLowerCase() === currentUser?.email?.toLowerCase())) {
        toast({
            title: 'Acción no permitida',
            description: 'No puedes revocar los permisos al superadministrador o a ti mismo.',
            variant: 'destructive',
        });
        setIsSubmitting(false);
        setActionToConfirm(null);
        return;
    }

    const callable = action === 'grant' ? setAdminClaim : revokeAdminClaim;
    const actionText = action === 'grant' ? 'concedido' : 'revocado';

    try {
      const result = await callable({ email });
      const resultData = result.data as { message: string };
      toast({
        title: '¡Éxito!',
        description: resultData.message || `Permiso de administrador ${actionText}.`,
        variant: 'default',
      });
      form.reset();
    } catch (error: any) {
      console.error(`Error al ${action === 'grant' ? 'conceder' : 'revocar'} el permiso:`, error);
      toast({
        title: 'Error',
        description: error.message || 'Ocurrió un error inesperado.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
      setActionToConfirm(null);
    }
  };

  const onSubmit = (data: AdminManagementFormData) => {
    if (actionToConfirm) {
      handleAction(actionToConfirm);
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
    if (typeof window !== 'undefined') {
      router.push('/');
    }
    return null;
  }

  return (
    <div className="container mx-auto py-12">
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle>Gestionar Administradores</CardTitle>
          <CardDescription>
            Concede o revoca permisos de administrador a otros usuarios usando su correo electrónico. El superadministrador no puede ser modificado.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <AlertDialog>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Correo Electrónico del Usuario</FormLabel>
                      <FormControl>
                        <Input placeholder="usuario@ejemplo.com" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="flex flex-col sm:flex-row gap-4">
                  <AlertDialogTrigger asChild>
                    <Button
                      type="button"
                      variant="outline"
                      className="w-full"
                      disabled={isSubmitting || !form.formState.isValid}
                      onClick={() => setActionToConfirm('grant')}
                    >
                      {isSubmitting && actionToConfirm === 'grant' ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                      Conceder Permisos
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogTrigger asChild>
                    <Button
                      type="button"
                      variant="destructive"
                      className="w-full"
                      disabled={isSubmitting || !form.formState.isValid}
                      onClick={() => setActionToConfirm('revoke')}
                    >
                      {isSubmitting && actionToConfirm === 'revoke' ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                      Revocar Permisos
                    </Button>
                  </AlertDialogTrigger>
                </div>
              </form>
            </Form>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>¿Estás seguro?</AlertDialogTitle>
                <AlertDialogDescription>
                  Estás a punto de {actionToConfirm === 'grant' ? 'conceder' : 'revocar'} permisos de administrador para el correo{' '}
                  <span className="font-bold">{form.watch('email')}</span>. Esta acción tiene implicaciones de seguridad.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel onClick={() => setActionToConfirm(null)}>Cancelar</AlertDialogCancel>
                <AlertDialogAction onClick={() => handleAction(actionToConfirm!)}>
                  Confirmar
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </CardContent>
      </Card>
    </div>
  );
}
