

"use client";

import React, { useState } from "react";
import { DM_Sans, DM_Mono } from "next/font/google";
import { useLogout } from "@/shared/hooks/useLogout";
import {
  LayoutDashboard,
  CalendarDays,
  Users,
  Stethoscope,
  BarChart3,
  Settings,
  LogOut,
  Bell,
  Search,
  TrendingUp,
  TrendingDown,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle,
  ChevronRight,
  Download,
  Filter,
  MoreHorizontal,
  Activity,
} from "lucide-react";

const dm = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });
const mono = DM_Mono({ subsets: ["latin"], weight: ["400", "500"] });

const STATS = [
  {
    label: "Consultas Hoje",
    value: "248",
    sub: "em 6 especialidades",
    trend: "+14%",
    up: true,
    icon: <CalendarDays size={18} />,
    accent: "#10b981",
    light: "#ecfdf5",
  },
  {
    label: "Total Utentes",
    value: "3.842",
    sub: "registados no sistema",
    trend: "+8%",
    up: true,
    icon: <Users size={18} />,
    accent: "#3b82f6",
    light: "#eff6ff",
  },
  {
    label: "Faltas Hoje",
    value: "31",
    sub: "consultas não atendidas",
    trend: "-5%",
    up: false,
    icon: <XCircle size={18} />,
    accent: "#ef4444",
    light: "#fef2f2",
  },
  {
    label: "Tempo Médio",
    value: "18min",
    sub: "por consulta realizada",
    trend: "+2min",
    up: false,
    icon: <Clock size={18} />,
    accent: "#f59e0b",
    light: "#fffbeb",
  },
];

const SPECIALTIES = [
  { name: "Clínica Geral", total: 68, done: 52, color: "#10b981" },
  { name: "Cardiologia", total: 42, done: 38, color: "#3b82f6" },
  { name: "Pediatria", total: 55, done: 41, color: "#8b5cf6" },
  { name: "Ortopedia", total: 31, done: 28, color: "#f59e0b" },
  { name: "Oftalmologia", total: 25, done: 20, color: "#ec4899" },
  { name: "Ginecologia", total: 27, done: 22, color: "#14b8a6" },
];

const RECENT = [
  { id: "C-0841", name: "Beatriz Nzinga", specialty: "Cardiologia", time: "08:30", status: "realizada" },
  { id: "C-0842", name: "Manuel Lopes", specialty: "Clínica Geral", time: "09:00", status: "realizada" },
  { id: "C-0843", name: "Ana Ferreira", specialty: "Pediatria", time: "09:30", status: "aguarda" },
  { id: "C-0844", name: "João Baptista", specialty: "Ortopedia", time: "10:00", status: "aguarda" },
  { id: "C-0845", name: "Conceição Silva", specialty: "Ginecologia", time: "10:30", status: "falta" },
  { id: "C-0846", name: "Pedro Afonso", specialty: "Oftalmologia", time: "11:00", status: "aguarda" },
];

const NAV = [
  { icon: <LayoutDashboard size={18} />, label: "Dashboard" },
  { icon: <CalendarDays size={18} />, label: "Consultas" },
  { icon: <Users size={18} />, label: "Utentes" },
  { icon: <Stethoscope size={18} />, label: "Especialidades" },
  { icon: <BarChart3 size={18} />, label: "Relatórios" },
  { icon: <Settings size={18} />, label: "Definições" },
];

const FLOW = [62, 85, 48, 92, 71, 88, 55, 76, 90, 63, 78, 84];
const FLOW_LABELS = ["07h", "08h", "09h", "10h", "11h", "12h", "13h", "14h", "15h", "16h", "17h", "18h"];

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, { label: string; color: string; bg: string; icon: React.ReactNode }> = {
    realizada: { label: "Realizada", color: "#10b981", bg: "#ecfdf5", icon: <CheckCircle2 size={11} /> },
    aguarda: { label: "Aguarda", color: "#f59e0b", bg: "#fffbeb", icon: <AlertCircle size={11} /> },
    falta: { label: "Falta", color: "#ef4444", bg: "#fef2f2", icon: <XCircle size={11} /> },
  };
  const s = map[status];
  return (
    <span
      className="flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold"
      style={{ color: s.color, background: s.bg }}
    >
      {s.icon}
      {s.label}
    </span>
  );
}

export default function AdminDashboard() {
  const { logout } = useLogout();
  const [activeNav, setActiveNav] = useState(0);
  const maxFlow = Math.max(...FLOW);

  return (
    <div className={`${dm.className} flex min-h-screen bg-[#f8f7fa] text-gray-900`}>

      {/* SIDEBAR */}
      <aside className="hidden lg:flex flex-col w-64 min-h-screen bg-[#0f0d13] text-white fixed top-0 left-0 z-20">
        <div className="px-6 pt-8 pb-6 border-b border-white/5">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-500 flex items-center justify-center">
              <Activity size={18} className="text-white" />
            </div>
            <div>
              <p className="font-bold text-sm leading-tight">HGL Sistema</p>
              <p className="text-[10px] text-white/40 font-medium">Agendamento</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-3 py-6 space-y-1">
          {NAV.map((item, i) => (
            <button
              key={i}
              onClick={() => setActiveNav(i)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                activeNav === i
                  ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/20"
                  : "text-white/40 hover:text-white hover:bg-white/5"
              }`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>

        <div className="px-3 pb-6 border-t border-white/5 pt-4">
          <button
            onClick={logout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-white/40 hover:text-red-400 hover:bg-red-400/10 transition-all"
          >
            <LogOut size={18} />
            Terminar Sessão
          </button>
        </div>
      </aside>

      {/* MAIN */}
      <div className="flex-1 lg:ml-64 flex flex-col min-h-screen">

        {/* TOPBAR */}
        <header className="sticky top-0 z-10 bg-[#f8f7fa]/80 backdrop-blur-sm border-b border-gray-200/60 px-6 py-4">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
            <div>
              <h1 className="text-xl font-bold text-gray-900">Dashboard</h1>
              <p className="text-xs text-gray-400 mt-0.5">Terça-feira, 12 de Maio de 2025</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="hidden md:flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-4 py-2.5 shadow-sm">
                <Search size={15} className="text-gray-400" />
                <input
                  placeholder="Pesquisar utente, consulta..."
                  className="bg-transparent text-sm outline-none text-gray-600 w-52"
                />
              </div>
              <button className="relative p-2.5 bg-white border border-gray-200 rounded-xl shadow-sm hover:border-gray-300 transition">
                <Bell size={18} className="text-gray-500" />
                <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
              </button>
              <button className="flex items-center gap-2 bg-[#0f0d13] text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-gray-800 transition shadow-sm">
                <Download size={15} />
                Exportar
              </button>
            </div>
          </div>
        </header>

        {/* PAGE */}
        <main className="flex-1 px-6 py-8 max-w-7xl mx-auto w-full space-y-8">

          {/* STATS */}
          <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {STATS.map((s, i) => (
              <div key={i} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-2.5 rounded-xl" style={{ background: s.light, color: s.accent }}>
                    {s.icon}
                  </div>
                  <span className="flex items-center gap-0.5 text-[11px] font-bold" style={{ color: s.up ? "#10b981" : "#ef4444" }}>
                    {s.up ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
                    {s.trend}
                  </span>
                </div>
                <p className="text-2xl font-bold text-gray-900">{s.value}</p>
                <p className="text-xs text-gray-400 mt-0.5 font-medium">{s.label}</p>
                <p className="text-[10px] text-gray-300 mt-0.5">{s.sub}</p>
              </div>
            ))}
          </section>

          {/* MIDDLE */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

            {/* FLUXO */}
            <section className="lg:col-span-8 bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="font-bold text-base text-gray-900">Fluxo de Consultas</h2>
                  <p className="text-xs text-gray-400 mt-0.5">Consultas por hora — hoje</p>
                </div>
                <button className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-gray-600 border border-gray-200 px-3 py-1.5 rounded-lg transition">
                  <Filter size={12} />
                  Filtrar
                </button>
              </div>
              <div className="flex items-end gap-1.5 h-36">
                {FLOW.map((h, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1.5 group">
                    <div
                      className="w-full rounded-t-lg transition-all duration-300 group-hover:opacity-80 cursor-pointer"
                      style={{
                        height: `${(h / maxFlow) * 100}%`,
                        background: h === maxFlow ? "#10b981" : h > 70 ? "#6ee7b7" : "#d1fae5",
                      }}
                    />
                    <span className="text-[9px] text-gray-300 font-medium">{FLOW_LABELS[i]}</span>
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-4 mt-4 pt-4 border-t border-gray-50">
                {[["bg-emerald-500", "Pico"], ["bg-emerald-200", "Normal"], ["bg-emerald-100", "Baixo"]].map(([bg, label]) => (
                  <div key={label} className="flex items-center gap-1.5">
                    <div className={`w-2.5 h-2.5 rounded-full ${bg}`} />
                    <span className="text-[11px] text-gray-400">{label}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* ESPECIALIDADES */}
            <section className="lg:col-span-4 bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-bold text-base text-gray-900">Especialidades</h2>
                <span className="text-[11px] text-gray-400 bg-gray-50 px-2 py-1 rounded-lg">Hoje</span>
              </div>
              <div className="space-y-4">
                {SPECIALTIES.map((s, i) => {
                  const pct = Math.round((s.done / s.total) * 100);
                  return (
                    <div key={i}>
                      <div className="flex justify-between items-center mb-1.5">
                        <span className="text-xs font-semibold text-gray-700">{s.name}</span>
                        <span className="text-[10px] text-gray-400 font-medium">{s.done}/{s.total}</span>
                      </div>
                      <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full rounded-full transition-all duration-700" style={{ width: `${pct}%`, background: s.color }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>

          {/* TABELA */}
          <section className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="flex items-center justify-between px-6 py-5 border-b border-gray-50">
              <div>
                <h2 className="font-bold text-base text-gray-900">Consultas Recentes</h2>
                <p className="text-xs text-gray-400 mt-0.5">Últimas marcações do dia</p>
              </div>
              <button className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600 hover:text-emerald-700 transition">
                Ver todas <ChevronRight size={13} />
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50/50">
                    <th className="text-left px-6 py-3 text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Nº</th>
                    <th className="text-left px-6 py-3 text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Utente</th>
                    <th className="text-left px-6 py-3 text-[11px] font-semibold text-gray-400 uppercase tracking-wider hidden md:table-cell">Especialidade</th>
                    <th className="text-left px-6 py-3 text-[11px] font-semibold text-gray-400 uppercase tracking-wider hidden md:table-cell">Hora</th>
                    <th className="text-left px-6 py-3 text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Estado</th>
                    <th className="px-6 py-3" />
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {RECENT.map((r, i) => (
                    <tr key={i} className="hover:bg-gray-50/50 transition-colors">
                      <td className="px-6 py-4">
                        <span className={`${mono.className} text-xs text-gray-400 font-medium`}>{r.id}</span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-xl bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-500 flex-shrink-0">
                            {r.name.split(" ").map((n: string) => n[0]).slice(0, 2).join("")}
                          </div>
                          <span className="text-sm font-semibold text-gray-800">{r.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 hidden md:table-cell">
                        <span className="text-sm text-gray-500">{r.specialty}</span>
                      </td>
                      <td className="px-6 py-4 hidden md:table-cell">
                        <span className={`${mono.className} text-sm text-gray-500`}>{r.time}</span>
                      </td>
                      <td className="px-6 py-4">
                        <StatusBadge status={r.status} />
                      </td>
                      <td className="px-6 py-4">
                        <button className="p-1.5 hover:bg-gray-100 rounded-lg transition">
                          <MoreHorizontal size={15} className="text-gray-400" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}