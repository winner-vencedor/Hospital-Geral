

"use client";

import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Avatar, AvatarFallback, AvatarImage } from "@/shared/components/ui/avatar";
import { Button } from "@/shared/components/ui/button";
import { useLogout } from "@/shared/hooks/useLogout";
import { useSession } from "@/shared/hooks/useSession";
import Image from "next/image";
import { LogOut, ChevronRight } from "lucide-react";
import Geral from "../../../../../public/Icons/Geral.png";
import { cn } from "@/shared/lib/utils";
import { ButtomnavItems } from "@/shared/components/array";

export function AppSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);
  const activeId = ButtomnavItems.find((i) => i.href === pathname)?.id ?? "inicio";
  const { logout } = useLogout();
  const { user } = useSession();

  const initials = user?.email
    ? user.email.slice(0, 2).toUpperCase()
    : "HG";

  return (
    <aside
      className={cn(
        "relative flex flex-col h-screen bg-white border-r border-slate-100 shadow-xl shadow-slate-200/60 transition-all duration-300 ease-in-out",
        collapsed ? "w-16" : "w-64"
      )}
    >
      
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-6 z-50 w-6 h-6 rounded-full bg-white border border-slate-200 shadow-md flex items-center justify-center hover:bg-slate-50 transition-all duration-200"
      >
        <ChevronRight
          className={cn(
            "size-3.5 text-slate-500 transition-transform duration-300",
            collapsed ? "rotate-0" : "rotate-180"
          )}
        />
      </button>

      {/* ── HEADER ── */}
      <div className="flex items-center gap-2 px-4 py-4 border-b border-slate-300">
        <Image src={Geral} className="w-10 h-10 shrink-0" alt="Logo" />
        {!collapsed && (
          <h1 className="font-bold text-base tracking-tight text-slate-700 truncate">
            Hospital Geral
          </h1>
        )}
      </div>

      {/* ── CONTENT ── */}
      <nav className="flex-1 overflow-y-auto px-3 py-6">
        <ul className="flex flex-col gap-1 items-start">
          {ButtomnavItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeId === item.id;

            return (
              <li key={item.id}>
                <button
                  onClick={() => router.push(item.href)}
                  className={cn(
                    "group flex items-center justify-center gap-3 w-full rounded-xl px-3 py-2 text-sm font-medium transition-all duration-200",
                    isActive
                      ? "bg-emerald-400 text-slate-50 shadow-sm"
                      : "text-slate-500 hover:bg-slate-50 hover:text-slate-700"
                  )}
                >
                  <Icon
                    className="size-5 shrink-0"
                    strokeWidth={isActive ? 2.2 : 1.6}
                  />
                  {!collapsed && (
                    <span className="truncate group-hover:translate-x-0.5 transition-transform">
                      {item.label}
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* ── FOOTER ── */}
      <div className="border-t border-slate-300 p-4">
        <div
          className={cn(
            "flex items-center gap-3 transition-all",
            collapsed ? "justify-center" : ""
          )}
        >
          <Avatar className="size-8 shrink-0">
            <AvatarImage src="/avatar-placeholder.png" alt="Utilizador" />
            <AvatarFallback className="bg-slate-200 text-slate-600 text-xs font-bold">
              {initials}
            </AvatarFallback>
          </Avatar>

          {!collapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-slate-700 truncate">
                {user?.email ?? "Utilizador"}
              </p>
              <p className="text-xs text-slate-400 truncate">
                {user?.role ?? "Paciente"}
              </p>
            </div>
          )}

          {!collapsed && (
            <Button
              variant="ghost"
              size="icon"
              className="text-slate-400 hover:text-emerald-400 hover:bg-emerald-50 shrink-0 transition-all"
              onClick={logout}
            >
              <LogOut className="group-hover:translate-x-1 transition-transform size-4" />
            </Button>
          )}
        </div>
      </div>
    </aside>
  );
}