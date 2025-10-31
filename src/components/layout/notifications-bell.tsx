
"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Bell, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import type { Account, Notification } from '@/lib/types';
import { formatDistanceToNow } from 'date-fns';
import { es } from 'date-fns/locale';

type NotificationsBellProps = {
  currentUser: Account;
  notifications: Notification[];
  markAsSeen: () => void;
};

export function NotificationsBell({ currentUser, notifications, markAsSeen }: NotificationsBellProps) {
  const [hasUnread, setHasUnread] = useState(false);

  useEffect(() => {
    if (notifications.length > 0 && currentUser.notifyBell) {
      const lastNotificationDate = new Date(notifications[0].createdAt);
      const lastCheckedDate = currentUser.lastCheckedNotifications ? new Date(currentUser.lastCheckedNotifications) : new Date(0);
      setHasUnread(lastNotificationDate > lastCheckedDate);
    } else {
      setHasUnread(false);
    }
  }, [notifications, currentUser.lastCheckedNotifications, currentUser.notifyBell]);

  const handleOpenChange = (open: boolean) => {
    if (open && hasUnread) {
      // Small delay to ensure user sees the content before marking as read
      setTimeout(() => {
        markAsSeen();
        setHasUnread(false);
      }, 1000);
    }
  };

  if (!currentUser.notifyBell) {
    return null;
  }
  
  return (
    <DropdownMenu onOpenChange={handleOpenChange}>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="relative" aria-label="Ver notificaciones">
          <Bell className="h-5 w-5" />
          {hasUnread && (
            <span className="absolute top-1.5 right-1.5 flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary"></span>
            </span>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-80">
        <DropdownMenuLabel>Notificaciones</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {notifications.length > 0 ? (
          <div className="max-h-96 overflow-y-auto">
            {notifications.map((notification) => (
              <DropdownMenuItem key={notification.id} asChild>
                <Link href={notification.url} className="flex items-start gap-3 py-2 px-3 cursor-pointer">
                  <Sparkles className="h-4 w-4 mt-1 text-primary shrink-0" />
                  <div className="flex-grow">
                    <p className="text-sm text-foreground">{notification.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {formatDistanceToNow(new Date(notification.createdAt), { addSuffix: true, locale: es })}
                    </p>
                  </div>
                </Link>
              </DropdownMenuItem>
            ))}
          </div>
        ) : (
          <p className="p-4 text-sm text-center text-muted-foreground">No hay notificaciones nuevas.</p>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
