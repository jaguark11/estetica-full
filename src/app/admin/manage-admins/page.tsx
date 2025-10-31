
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
import { useSiteContent } from '@/hooks/use-site-content';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { app } from '@/lib/firebase';
import type { Role } from '@/lib/types';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const functions = getFunctions(app);
const setUserRole = httpsCallable(functions, 'setUserRole');

const MEGA_USER_EMAIL = 'kristiandavid2011@gmail.com';

const adminManagementSchema = z.object({
  email: z.string().email('Debe ser una dirección de correo electrónico válida.'),
  role: z.enum(['superadmin', 'admin', 'user']),
});

type AdminManagementFormData = z.infer<typeof adminManagementSchema>;

export default function ManageAdminsPage() {
  const { currentUser, currentUserRole, isLoading: isAuthLoading } = useSiteContent();
  const router = useRouter();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [actionToConfirm, setActionToConfirm] = useState<{ email: string, role: Role | null } | null>(null);

  const form = useForm<AdminManagementFormData>({
    resolver: zodResolver(adminManagementSchema),
    defaultValues: {
      email: '',
      role: 'admin',
    },
  });

  const canManagePermissions = currentUserRole === 'mega' || currentUserRole === 'superadmin';

  const handleAction = async (email: string, role: Role | null) => {
    setIsSubmitting(true);
    
    if (email.toLowerCase() === MEGA_USER_EMAIL) {
        toast({
            title: 'Acción no permitida',
            description: 'No puedes modificar los permisos del usuario Mega.',
            variant: 'destructive',
        });
        setIsSubmitting(false);
        setActionToConfirm(null);
        return;
    }

    try {
      const result = await setUserRole({ email, role });
      const resultData = result.data as { message: string };
      toast({
        title: '¡Éxito!',
        description: resultData.message,
        variant: 'default',
      });
      form.reset();
    } catch (error: any) {
      console.error(`Error al establecer el rol:`, error);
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
    const roleToSet = data.role === 'user' ? null : data.role;
    setActionToConfirm({ email: data.email, role: roleToSet });
  };

  if (isAuthLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  if (!canManagePermissions) {
    if (typeof window !== 'undefined') {
      router.push('/');
    }
    return null;
  }

  const getRoleName = (role: Role | null) => {
    if (role === 'mega') return 'Mega';
    if (role === 'superadmin') return 'Superadministrador';
    if (role === 'admin') return 'Administrador';
    return 'Usuario';
  }

  return (
    <div className="container mx-auto py-12">
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle>Gestionar Permisos de Usuario</CardTitle>
          <CardDescription>
            Concede o revoca roles de administrador. Como {getRoleName(currentUserRole)}, puedes gestionar los siguientes roles.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <AlertDialog onOpenChange={(open) => !open && setActionToConfirm(null)}>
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
                <FormField
                  control={form.control}
                  name="role"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Rol a Asignar</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Selecciona un rol" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                           {currentUserRole === 'mega' && <SelectItem value="superadmin">Superadministrador</SelectItem>}
                           {(currentUserRole === 'mega' || currentUserRole === 'superadmin') && <SelectItem value="admin">Administrador</SelectItem>}
                           <SelectItem value="user">Quitar todos los permisos (Usuario)</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <AlertDialogTrigger asChild>
                   <Button
                      type="submit"
                      className="w-full"
                      disabled={isSubmitting || !form.formState.isValid}
                    >
                      {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                      Actualizar Rol
                    </Button>
                </AlertDialogTrigger>
              </form>
            </Form>
            
            {actionToConfirm && (
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>¿Estás absolutamente seguro?</AlertDialogTitle>
                    <AlertDialogDescription>
                      Estás a punto de establecer el rol de{' '}
                      <span className="font-bold">{getRoleName(actionToConfirm.role)}</span> para el usuario con correo{' '}
                      <span className="font-bold">{actionToConfirm.email}</span>. Esta acción tiene implicaciones de seguridad.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancelar</AlertDialogCancel>
                    <AlertDialogAction onClick={() => handleAction(actionToConfirm.email, actionToConfirm.role)}>
                      Confirmar y cambiar rol
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
            )}

          </AlertDialog>
        </CardContent>
      </Card>
    </div>
  );
}
