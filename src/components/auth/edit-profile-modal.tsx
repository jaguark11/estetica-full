
"use client";

import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import type { Dispatch, SetStateAction } from "react";
import type { Account } from "@/lib/types";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "../ui/switch";

type EditProfileModalProps = {
  isOpen: boolean;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
  currentUser: Account;
  updateProfile: (data: { name?: string; profilePictureUrl?: string; notifyEmail?: boolean; notifyBell?: boolean; }) => { success: boolean; message: string };
  changePassword: (currentPassword: string, newPassword: string) => { success: boolean; message: string };
};

const profileSchema = z.object({
  name: z.string().min(2, "El nombre debe tener al menos 2 caracteres."),
  profilePictureUrl: z.string().url("Debe ser una URL válida.").or(z.literal("")),
});

const passwordSchema = z.object({
  currentPassword: z.string().min(1, "La contraseña actual es requerida."),
  newPassword: z.string().min(6, "La nueva contraseña debe tener al menos 6 caracteres."),
  confirmPassword: z.string(),
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: "Las nuevas contraseñas no coinciden",
  path: ["confirmPassword"],
});

const notificationsSchema = z.object({
  notifyEmail: z.boolean(),
  notifyBell: z.boolean(),
});


export function EditProfileModal({ isOpen, setIsOpen, currentUser, updateProfile, changePassword }: EditProfileModalProps) {
  const handleOpenChange = (open: boolean) => {
    if (!open) {
      setIsOpen(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Editar Perfil</DialogTitle>
          <DialogDescription>Realiza cambios en tu perfil aquí. Haz clic en guardar cuando hayas terminado.</DialogDescription>
        </DialogHeader>
        <Tabs defaultValue="profile" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="profile">Perfil</TabsTrigger>
            <TabsTrigger value="password">Contraseña</TabsTrigger>
            <TabsTrigger value="notifications">Notificaciones</TabsTrigger>
          </TabsList>
          <TabsContent value="profile">
            <ProfileForm currentUser={currentUser} updateProfile={updateProfile} setIsOpen={setIsOpen} />
          </TabsContent>
          <TabsContent value="password">
            <PasswordForm changePassword={changePassword} setIsOpen={setIsOpen} />
          </TabsContent>
           <TabsContent value="notifications">
            <NotificationsForm currentUser={currentUser} updateProfile={updateProfile} setIsOpen={setIsOpen} />
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}

function ProfileForm({ currentUser, updateProfile, setIsOpen }: { currentUser: Account, updateProfile: any, setIsOpen: any }) {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof profileSchema>>({
    resolver: zodResolver(profileSchema),
    defaultValues: { 
      name: currentUser.name || "", 
      profilePictureUrl: currentUser.profilePictureUrl || "" 
    },
  });

  function onSubmit(values: z.infer<typeof profileSchema>) {
    const result = updateProfile(values);
    toast({
      title: result.success ? "Éxito" : "Error",
      description: result.message,
      variant: result.success ? "default" : "destructive",
    });
    if (result.success) {
      setIsOpen(false);
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nombre</FormLabel>
              <FormControl>
                <Input placeholder="Tu Nombre" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="profilePictureUrl"
          render={({ field }) => (
            <FormItem>
              <FormLabel>URL de Foto de Perfil</FormLabel>
              <FormControl>
                <Input placeholder="https://ejemplo.com/imagen.png" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full">Guardar Cambios</Button>
      </form>
    </Form>
  );
}

function PasswordForm({ changePassword, setIsOpen }: any) {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof passwordSchema>>({
    resolver: zodResolver(passwordSchema),
    defaultValues: { currentPassword: "", newPassword: "", confirmPassword: "" },
  });

  function onSubmit(values: z.infer<typeof passwordSchema>) {
    const result = changePassword(values.currentPassword, values.newPassword);
    toast({
      title: result.success ? "Éxito" : "Error",
      description: result.message,
      variant: result.success ? "default" : "destructive",
    });
    if (result.success) {
        form.reset();
        setIsOpen(false);
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4">
        <FormField
          control={form.control}
          name="currentPassword"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Contraseña Actual</FormLabel>
              <FormControl>
                <Input type="password" placeholder="••••••••" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="newPassword"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nueva Contraseña</FormLabel>
              <FormControl>
                <Input type="password" placeholder="••••••••" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="confirmPassword"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Confirmar Nueva Contraseña</FormLabel>
              <FormControl>
                <Input type="password" placeholder="••••••••" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full">Cambiar Contraseña</Button>
      </form>
    </Form>
  );
}

function NotificationsForm({ currentUser, updateProfile, setIsOpen }: { currentUser: Account, updateProfile: any, setIsOpen: any }) {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof notificationsSchema>>({
    resolver: zodResolver(notificationsSchema),
    defaultValues: {
      notifyEmail: currentUser.notifyEmail ?? true,
      notifyBell: currentUser.notifyBell ?? true,
    },
  });

  function onSubmit(values: z.infer<typeof notificationsSchema>) {
    const result = updateProfile(values);
    toast({
      title: result.success ? "Éxito" : "Error",
      description: result.message,
      variant: result.success ? "default" : "destructive",
    });
    if (result.success) {
      setIsOpen(false);
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 py-4">
        <FormField
          control={form.control}
          name="notifyEmail"
          render={({ field }) => (
            <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
              <div className="space-y-0.5">
                <FormLabel className="text-base">Notificaciones por Correo</FormLabel>
                <DialogDescription>
                  Recibir un correo cuando haya contenido nuevo.
                </DialogDescription>
              </div>
              <FormControl>
                <Switch
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              </FormControl>
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="notifyBell"
          render={({ field }) => (
            <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
              <div className="space-y-0.5">
                <FormLabel className="text-base">Notificaciones en la Web</FormLabel>
                <DialogDescription>
                  Mostrar novedades en la campana de notificaciones.
                </DialogDescription>
              </div>
              <FormControl>
                <Switch
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              </FormControl>
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full">Guardar Preferencias</Button>
      </form>
    </Form>
  );
}
