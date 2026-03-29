


"use client";

import { Roboto } from "next/font/google";
import { useSession } from "@/shared/hooks/useSession";
import {
  BellDot,
  ChevronRight,
  Calendar,
  Search,
  Stethoscope,
  Activity,
  Dna,
  Clock,
} from "lucide-react";

const roboto = Roboto({ subsets: ["latin"], weight: ["400", "500", "700"] });

const CALENDAR_DAYS = [
  { day: "Seg", date: "8" },
  { day: "Ter", date: "9" },
  { day: "Qua", date: "10" },
  { day: "Qui", date: "11" },
  { day: "Sex", date: "12" },
  { day: "Sáb", date: "13" },
];

const SPECIALTIES = [
  { label: "Clínica Geral", color: "bg-[#E293DF]", icon: <Stethoscope size={22} /> },
  { label: "Ortopedia", color: "bg-[#64A3D9]", icon: <Activity size={22} /> },
  { label: "Oftalmologia", color: "bg-[#56C5A8]", icon: <Dna size={22} /> },
];

const UPCOMING = [
  { name: "Dr. Ronald Richards", time: "10:00 AM", specialty: "Cardiologia" },
  { name: "Dra. Ana Ferreira", time: "14:30 PM", specialty: "Pediatria" },
];

const TODAY = "12 de Maio";
const ACTIVE_DATE = "12";

export default function MobileNav() {
  const { user } = useSession();

  const initials = user?.email
    ? user.email.slice(0, 2).toUpperCase()
    : "HG";

  return (
    <div className={`${roboto.className} min-h-screen bg-slate-50 text-gray-900 pb-16`}>

      {/* HEADER */}
      <header className="w-full pt-8 pb-6 px-6 max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center gap-3 bg-white rounded-full p-1.5 pr-5 shadow-sm border border-gray-100">
          <div className="w-10 h-10 flex justify-center items-center rounded-full bg-emerald-100 text-emerald-700 font-bold text-sm">
            {initials}
          </div>
          <div className="flex flex-col overflow-hidden">
            <h3 className="text-sm font-bold truncate leading-tight">
              {user?.name || "Utilizador"}
            </h3>
            <p className="text-[11px] text-gray-400 truncate">
              {user?.email || "email@exemplo.com"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="hidden md:flex items-center bg-white rounded-full px-4 py-2.5 border border-gray-100 shadow-sm gap-2">
            <Search size={16} className="text-gray-400" />
            <input
              placeholder="Pesquisar..."
              className="bg-transparent text-sm outline-none text-gray-700 w-40"
            />
          </div>

          <button className="md:hidden p-3 bg-white rounded-full shadow-sm border border-gray-100 active:scale-95 transition">
            <Search size={18} className="text-gray-600" />
          </button>

          <button className="p-3 bg-white rounded-full shadow-sm border border-gray-100 relative active:scale-95 transition">
            <BellDot size={18} className="text-gray-600" />
            <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
          </button>
        </div>
      </header>

      {/* ===== MOBILE ===== */}
      <main className="md:hidden flex flex-col gap-8 px-6">

        <section className="flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-xs text-gray-400 uppercase tracking-wide">Hoje</p>
              <h2 className="text-xl font-bold">{TODAY}</h2>
            </div>
            <button className="p-2.5 bg-white rounded-xl shadow-sm border border-gray-100">
              <Calendar size={18} className="text-gray-500" />
            </button>
          </div>

          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
            {CALENDAR_DAYS.map((item, i) => (
              <div
                key={i}
                className={`flex flex-col items-center min-w-[52px] py-3 rounded-2xl transition-all ${
                  item.date === ACTIVE_DATE
                    ? "bg-emerald-500 text-white shadow-md"
                    : "bg-white text-gray-400 border border-gray-100"
                }`}
              >
                <span className="text-[10px] font-medium">{item.day}</span>
                <span className="font-bold text-sm mt-0.5">{item.date}</span>
              </div>
            ))}
          </div>
        </section>

        <div className="bg-gradient-to-br from-emerald-400 to-emerald-600 text-white p-5 rounded-[28px] flex justify-between items-center shadow-md">
          <div>
            <p className="text-xs opacity-80 mb-1">Próxima consulta</p>
            <p className="font-bold text-sm">{TODAY} — 09:00</p>
            <p className="text-xs opacity-70 mt-0.5">Clínica Geral</p>
          </div>
          <button className="flex items-center gap-1 bg-white/20 hover:bg-white/30 px-4 py-2 rounded-full text-xs font-bold transition">
            Ver <ChevronRight size={14} />
          </button>
        </div>

        <section>
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-lg font-bold">Especialidades</h2>
            <button className="text-xs text-emerald-500 font-medium">Ver todas</button>
          </div>
          <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
            {SPECIALTIES.map((s, i) => (
              <SpecialtyCard key={i} {...s} />
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-lg font-bold mb-3">Próximas Consultas</h2>
          <div className="flex flex-col gap-3">
            {UPCOMING.map((item, i) => (
              <AppointmentCard key={i} {...item} />
            ))}
          </div>
        </section>
      </main>

      {/* ===== DESKTOP ===== */}
      <main className="hidden md:grid max-w-7xl mx-auto px-6 grid-cols-12 gap-8">

        <div className="col-span-8 flex flex-col gap-6">

          <section className="bg-white p-6 rounded-[32px] shadow-sm border border-gray-100">
            <div className="flex justify-between items-center mb-6">
              <div>
                <p className="text-xs text-gray-400 uppercase tracking-wide">Hoje</p>
                <h2 className="text-xl font-bold">{TODAY}</h2>
              </div>
              <button className="p-2.5 bg-slate-50 rounded-xl border border-gray-100">
                <Calendar size={18} className="text-gray-500" />
              </button>
            </div>

            <div className="flex gap-3">
              {CALENDAR_DAYS.map((item, i) => (
                <div
                  key={i}
                  className={`flex-1 text-center py-4 rounded-2xl transition-all ${
                    item.date === ACTIVE_DATE
                      ? "bg-emerald-500 text-white shadow-md"
                      : "bg-slate-50 text-gray-400 border border-gray-100"
                  }`}
                >
                  <div className="text-xs font-medium">{item.day}</div>
                  <div className="font-bold mt-0.5">{item.date}</div>
                </div>
              ))}
            </div>
          </section>

          <section className="grid grid-cols-3 gap-4">
            {SPECIALTIES.map((s, i) => (
              <SpecialtyCard key={i} {...s} desktop />
            ))}
          </section>

          <section className="bg-white p-6 rounded-[32px] shadow-sm border border-gray-100">
            <h2 className="text-lg font-bold mb-4">Próximas Consultas</h2>
            <div className="flex flex-col gap-3">
              {UPCOMING.map((item, i) => (
                <AppointmentCard key={i} {...item} />
              ))}
            </div>
          </section>
        </div>

        <div className="col-span-4 flex flex-col gap-4">

          <div className="bg-gradient-to-br from-emerald-400 to-emerald-600 text-white p-6 rounded-[32px] shadow-md">
            <p className="text-xs opacity-80 mb-1">Próxima consulta</p>
            <p className="font-bold text-lg">{TODAY}</p>
            <p className="text-sm opacity-90 mt-0.5">09:00 — Clínica Geral</p>
            <button className="mt-4 w-full bg-white/20 hover:bg-white/30 text-white text-sm font-bold py-2.5 rounded-xl transition">
              Ver detalhes
            </button>
          </div>

          <div className="bg-white p-5 rounded-[24px] shadow-sm border border-gray-100">
            <h3 className="font-bold text-sm mb-4 text-gray-700">Resumo</h3>
            <div className="grid grid-cols-2 gap-3">
              <StatCard label="Consultas" value="12" color="bg-emerald-50 text-emerald-700" />
              <StatCard label="Canceladas" value="2" color="bg-red-50 text-red-500" />
              <StatCard label="Pendentes" value="3" color="bg-amber-50 text-amber-600" />
              <StatCard label="Realizadas" value="7" color="bg-blue-50 text-blue-600" />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

function SpecialtyCard({ label, color, icon, desktop = false }: {
  label: string;
  color: string;
  icon: React.ReactNode;
  desktop?: boolean;
}) {
  return (
    <button className={`${color} ${desktop ? "h-[130px]" : "min-w-[120px] h-[120px]"} rounded-3xl p-4 text-white flex flex-col justify-between hover:opacity-90 active:scale-95 transition-all shadow-sm`}>
      <div className="bg-white/20 w-9 h-9 rounded-xl flex items-center justify-center">
        {icon}
      </div>
      <span className="font-bold text-sm leading-tight">{label}</span>
    </button>
  );
}

function AppointmentCard({ name, time, specialty }: {
  name: string;
  time: string;
  specialty: string;
}) {
  return (
    <div className="bg-slate-50 border border-gray-100 p-4 rounded-2xl flex items-center gap-4 hover:shadow-sm transition">
      <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center flex-shrink-0">
        <Activity size={20} className="text-emerald-600" />
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="font-bold text-sm truncate">{name}</h4>
        <p className="text-xs text-gray-400 mt-0.5">{specialty}</p>
      </div>
      <div className="flex items-center gap-1 text-xs text-gray-400 flex-shrink-0">
        <Clock size={12} />
        <span>{time}</span>
      </div>
      <ChevronRight size={16} className="text-gray-300 flex-shrink-0" />
    </div>
  );
}

function StatCard({ label, value, color }: {
  label: string;
  value: string;
  color: string;
}) {
  return (
    <div className={`${color} rounded-2xl p-3 flex flex-col`}>
      <span className="text-2xl font-bold">{value}</span>
      <span className="text-xs font-medium opacity-80 mt-0.5">{label}</span>
    </div>
  );
}