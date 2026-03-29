"use client";
import { useSession } from "@/shared/hooks/useSession";
import { Button } from "@/shared/components/ui/button";
import { useLogout } from "@/shared/hooks/useLogout";
import {
  User,
  Lock,
  Bell,
  Globe,
  Info,
  Sun,
  Calendar,
  HelpCircle,
  Phone,
  ChevronRight,
  Home,
  LogOut,
  Compass,
  Heart,
  Users,
  Pencil,
  Shield,
} from "lucide-react";

// ─── Tipos ────────────────────────────────────────────────────────────────────
interface MenuItem {
  icon: React.ElementType;
  label: string;
  value?: string;
  href?: string;
}

interface MenuGroup {
  title: string;
  items: MenuItem[];
}

// ─── Dados ────────────────────────────────────────────────────────────────────
const MENU_GROUPS: MenuGroup[] = [
  {
    title: "Conta",
    items: [
      { icon: User, label: "Gerir Perfil" },
      { icon: Lock, label: "Password & Segurança" },
      { icon: Bell, label: "Notificações" },
      { icon: Globe, label: "Idioma", value: "Português" },
    ],
  },
  {
    title: "Preferências",
    items: [
      { icon: Info, label: "Sobre Nós" },
      { icon: Sun, label: "Tema", value: "Claro" },
      { icon: Calendar, label: "Consultas" },
    ],
  },
  {
    title: "Suporte",
    items: [
      { icon: HelpCircle, label: "Centro de Ajuda" },
      { icon: Phone, label: "Contacte-nos" },
    ],
  },
];

function MenuRow({ item }: { item: MenuItem }) {
  const Icon = item.icon;
  return (
    <button className="flex items-center w-full px-4 py-3.5 hover:bg-gray-50 transition-colors group">
      <Icon
        size={18}
        className="text-gray-500 mr-3 shrink-0"
        strokeWidth={1.5}
      />
      <span className="flex-1 text-left text-sm text-gray-800 font-medium">
        {item.label}
      </span>
      {item.value && (
        <span className="text-sm text-gray-400 mr-2">{item.value}</span>
      )}
      <ChevronRight
        size={16}
        className="text-gray-400 group-hover:text-gray-600 transition-colors"
      />
    </button>
  );
}

function MenuSection({ group }: { group: MenuGroup }) {
  return (
    <div className="mb-5">
      <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-1 mb-1">
        {group.title}
      </p>
      <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm divide-y divide-gray-50">
        {group.items.map((item, i) => (
          <MenuRow key={i} item={item} />
        ))}
      </div>
    </div>
  );
}

// ─── Página principal ─────────────────────────────────────────────────────────
export default function Profile() {
  const { logout } = useLogout();
  const { user } = useSession();
  const initials = user?.email ? user.email.slice(0, 2).toUpperCase() : "HG";
  return (
    <div className="min-h-screen bg-slate-200 flex flex-col gap-3 md:px-6 md:py-6">
      {/* Título da página */}
      <div className="px-6 pt-6  pb-4 bg-white md:hidden">
        <h1 className="text-lg font-bold text-gray-900 text-center">Perfil</h1>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto px-4 pb-1 md:grid md:grid-cols-2 md:gap-x-4 md:gap-y-6  md:w-full">
        <div className="md:hidden bg-white rounded-2xl border border-gray-100 shadow-sm px-4 py-4 flex items-center gap-4 mb-5">
          <div className="w-14 h-14 rounded-full bg-gray-300 flex items-center justify-center shrink-0 shadow-md">
         
            {initials}
          </div>
          <div>
            <p className="text-base font-bold text-gray-900 leading-tight">
              {user?.name}
            </p>
            <p className="text-sm text-gray-400">{user?.email}</p>
          </div>
        </div>
         <div className="hidden md:block bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden md:sticky md:top-6">

        {/* Banner */}
        <div className="h-1/2 bg-linear-to-br from-emerald-400 via-emerald-500 to-teal-500 relative flex items-center justify-center">
        <div className="w-16 h-16 rounded-full bg-gray-300  flex items-center justify-center shadow-md font-bold text-gray-700 text-lg">
              {initials}
            </div>
        </div>

        {/* Avatar + Info */}
        <div className="px-5 pb-5">
   
          <p className="text-base font-bold text-gray-900 leading-tight">
            {user?.name ?? "Utilizador"}
          </p>
          <p className="text-xs text-gray-400 mt-0.5 mb-4">
            {user?.email ?? "utilizador@email.com"}
          </p>

      
        
          
        </div>
      </div>

    <div>
        {MENU_GROUPS.map((group, i) => (
          <MenuSection key={i} group={group} />
        ))}

        <div className="px-4 md:hidden mb-10">
        <Button
          variant="ghost"
          size="icon"
          className="text-slate-400 hover:text-emerald-400 hover: shrink-0 transition-all"
          onClick={logout}
        >
          Sair
          <LogOut className="group-hover:translate-x-1 transition-transform size-4" />
        </Button>
        </div>
        </div>
      </div>


    </div>
  );
}


