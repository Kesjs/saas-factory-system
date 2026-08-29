"use client";

import * as React from "react";
import {
  Sidebar,
  SidebarProvider,
  SidebarInset,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useUserProfile } from "@/hooks/useUserProfile";
import { LayoutDashboard, Settings } from "lucide-react";

/**
 * NAV_ITEMS — à adapter à chaque projet. Garder la structure plate (pas de
 * sous-menus) sauf besoin réel — voir docs/LESSONS.md du SaaS Factory System :
 * un item de menu qui pointe vers une page qui n'existe pas encore est un
 * piège classique, ne pas ajouter un item avant que sa page existe.
 */
const NAV_ITEMS = [
  { title: "Tableau de bord", url: "/dashboard", icon: LayoutDashboard },
  // { title: "[Ressource principale]", url: "/dashboard/[resource]", icon: SomeIcon },
  { title: "Paramètres", url: "/dashboard/settings", icon: Settings },
];

export function AppSidebar() {
  const userProfile = useUserProfile();

  return (
    <Sidebar>
      <div className="flex flex-col h-full p-3">
        <div className="font-bold text-[15px] px-2 py-3">Mon SaaS</div>

        <nav className="flex-1 space-y-1">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.url}
              href={item.url}
              className="flex items-center gap-2.5 px-2.5 py-2 rounded-[6px] text-[13px] font-medium text-[var(--text-secondary,#52525B)] hover:bg-[var(--bg-subtle,#F4F2EC)] hover:text-[var(--text-primary,#18181B)] transition-colors"
            >
              <item.icon className="w-4 h-4" />
              {item.title}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 px-2 py-2 border-t border-[var(--border-default,#E4E0D8)] mt-2">
          <Avatar className="h-8 w-8">
            <AvatarImage src={userProfile.avatar} alt={userProfile.name} />
            <AvatarFallback>{userProfile.name.slice(0, 2).toUpperCase()}</AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <div className="text-[13px] font-semibold truncate">{userProfile.name}</div>
            <div className="text-[11px] text-[var(--text-muted,#71717A)] truncate">
              {userProfile.role}
            </div>
          </div>
        </div>
      </div>
    </Sidebar>
  );
}

export function DashboardShell({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider defaultOpen>
      <AppSidebar />
      <SidebarInset>
        <header className="flex items-center h-14 px-4 border-b border-[var(--border-default,#E4E0D8)]">
          <SidebarTrigger />
        </header>
        <main className="p-4">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
