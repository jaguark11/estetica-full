
"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { LogOut, User, Edit, Menu, Shield, UserCog, Crown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { Account, Role } from "@/lib/types";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Logo } from "../ui/logo";
import { ThemeToggle } from "../theme-toggle";
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "../ui/sheet";
import { NotificationsBell } from "./notifications-bell";
import type { useSiteContent } from "@/hooks/use-site-content";


type HeaderProps = {
  currentUser: Account | null;
  currentUserRole: Role | null;
  logout: () => void;
  onLogin: () => void;
  onRegister: () => void;
  onEditProfile: () => void;
  notificationsContext: {
    notifications: any[];
    markNotificationsAsSeen: () => void;
  }
};

const navLinks = [
  { name: "Servicios", href: "#services" },
  { name: "Resultados", href: "#before-after" },
  { name: "Galería", href: "#gallery" },
  { name: "Testimonios", href: "#reviews" },
  { name: "Contacto", href: "#contact" },
];

export default function Header({ currentUser, currentUserRole, logout, onLogin, onRegister, onEditProfile, notificationsContext }: HeaderProps) {
  const isAdmin = currentUserRole === 'admin' || currentUserRole === 'superadmin' || currentUserRole === 'mega';
  const canManageAdmins = currentUserRole === 'mega' || currentUserRole === 'superadmin';

  const getRoleName = (role: Role | null) => {
    switch (role) {
      case 'mega': return 'Mega';
      case 'superadmin': return 'Superadmin';
      case 'admin': return 'Admin';
      default: return 'Usuario';
    }
  }
  
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 shadow-sm">
      <div className="container flex h-20 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Logo className="h-10 w-auto" />
          <span className="text-xl font-bold tracking-tight text-primary font-headline">
            KaroPaz
          </span>
        </Link>
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="text-sm font-medium text-foreground/70 transition-colors hover:text-foreground">
              {link.name}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
           <ThemeToggle />
           {currentUser && (
            <NotificationsBell 
              currentUser={currentUser}
              notifications={notificationsContext.notifications}
              markAsSeen={notificationsContext.markNotificationsAsSeen}
            />
           )}
          {currentUser ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="secondary" size="sm" className="relative flex items-center gap-2">
                  <Avatar className="h-6 w-6">
                    <AvatarImage src={currentUser.profilePictureUrl} alt={currentUser.name} />
                    <AvatarFallback>{currentUser.name?.[0]}</AvatarFallback>
                  </Avatar>
                  <span className="hidden sm:inline">{currentUser.name}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">{currentUser.name}</p>
                    <p className="text-xs leading-none text-muted-foreground truncate">
                      {currentUser.email}
                    </p>
                     <p className="text-xs leading-none text-primary font-semibold pt-1">
                      {getRoleName(currentUserRole)}
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={onEditProfile}>
                  <Edit className="mr-2 h-4 w-4" />
                  <span>Editar Perfil</span>
                </DropdownMenuItem>
                 {isAdmin && (
                   <>
                    <DropdownMenuItem asChild>
                      <Link href="/admin/notify">
                        <Shield className="mr-2 h-4 w-4" />
                        <span>Notificar Usuarios</span>
                      </Link>
                    </DropdownMenuItem>
                    {canManageAdmins && (
                      <DropdownMenuItem asChild>
                        <Link href="/admin/manage-admins">
                          {currentUserRole === 'mega' ? <Crown className="mr-2 h-4 w-4 text-yellow-500" /> : <UserCog className="mr-2 h-4 w-4" />}
                          <span>Gestionar Permisos</span>
                        </Link>
                      </DropdownMenuItem>
                    )}
                  </>
                )}
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={logout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Cerrar Sesión</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="hidden md:flex items-center gap-2">
              <Button variant="ghost" size="sm" onClick={onLogin}>
                Iniciar Sesión
              </Button>
              <Button size="sm" onClick={onRegister}>
                Registrarse
              </Button>
            </div>
          )}
           <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Abrir menú</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                <nav className="flex flex-col gap-6 mt-8">
                  {navLinks.map((link) => (
                    <SheetClose asChild key={link.name}>
                      <a href={link.href} className="text-lg font-medium text-foreground/80 transition-colors hover:text-foreground">
                        {link.name}
                      </a>
                    </SheetClose>
                  ))}
                </nav>
                <div className="mt-8 border-t pt-6">
                  {!currentUser && (
                    <div className="flex flex-col gap-4">
                       <SheetClose asChild>
                        <Button variant="ghost" onClick={onLogin}>
                          Iniciar Sesión
                        </Button>
                      </SheetClose>
                      <SheetClose asChild>
                        <Button onClick={onRegister}>
                          Registrarse
                        </Button>
                      </SheetClose>
                    </div>
                  )}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
