
"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { LogOut, User, Edit } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { Account } from "@/lib/types";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Logo } from "../ui/logo";

type HeaderProps = {
  currentUser: Account | null;
  logout: () => void;
  onLogin: () => void;
  onRegister: () => void;
  onEditProfile: () => void;
};

export default function Header({ currentUser, logout, onLogin, onRegister, onEditProfile }: HeaderProps) {
  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Gallery", href: "#gallery" },
    { name: "Reviews", href: "#reviews" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 shadow-sm">
      <div className="container flex h-20 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Logo className="h-10 w-auto text-primary" />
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
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={onEditProfile}>
                  <Edit className="mr-2 h-4 w-4" />
                  <span>Edit Profile</span>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={logout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Log out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <>
              <Button variant="ghost" size="sm" onClick={onLogin}>
                Log in
              </Button>
              <Button size="sm" onClick={onRegister}>
                Register
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
