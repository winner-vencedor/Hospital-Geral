


"use client";

import React, { useState } from "react";
import { Roboto } from "next/font/google";
import {
  Search,
  Filter,
  Calendar,
  Clock,
  MoreVertical,
  CheckCircle2,
  Clock3,
  XCircle,
  ChevronRight,
} from "lucide-react";

const roboto = Roboto({ subsets: ["latin"], weight: ["400", "500", "700"] });

export default function AppointmentHistory() {
  const [activeTab, setActiveTab] = useState("upcoming");

  const appointments = [
    {
      id: 1,
      doctor: "Dr. Ronald Richards",
      specialty: "Cardiologista",
      date: "12 Mai, 2024",
      time: "10:00 AM",
      status: "Confirmado",
      type: "upcoming",
    },
    {
      id: 2,
      doctor: "Dra. Anna Steward",
      specialty: "Dermatologista",
      date: "05 Mai, 2024",
      time: "14:30 PM",
      status: "Concluído",
      type: "past",
    },
    {
      id: 3,
      doctor: "Dr. Lawrence Ray",
      specialty: "Ortopedista",
      date: "20 Abr, 2024",
      time: "09:00 AM",
      status: "Cancelado",
      type: "past",
    },
  ];

  const filtered = appointments.filter((app) =>
    activeTab === "upcoming" ? app.type === "upcoming" : app.type === "past"
  );

  return (
    <div className={`${roboto.className} min-h-screen bg-[#F8FAFC] text-gray-900 pb-20`}>
      
      {/* HEADER */}
      <header className="sticky top-0 z-10 backdrop-blur bg-white/80 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-6">
          
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold tracking-tight">
              Suas Consultas
            </h1>

            <button className="p-2 rounded-full bg-slate-50 hover:bg-slate-100 transition">
              <Filter size={18} className="text-gray-500" />
            </button>
          </div>

          {/* SEARCH */}
          <div className="relative mb-6">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Buscar médico ou especialidade..."
              className="w-full bg-white border border-gray-100 rounded-2xl py-3 pl-12 pr-4 text-sm shadow-sm focus:ring-2 focus:ring-emerald-500/20 outline-none"
            />
          </div>

          {/* TABS */}
          <div className="flex gap-6">
            <TabButton
              label="Próximas"
              active={activeTab === "upcoming"}
              onClick={() => setActiveTab("upcoming")}
            />
            <TabButton
              label="Histórico"
              active={activeTab === "past"}
              onClick={() => setActiveTab("past")}
            />
          </div>
        </div>
      </header>

      {/* LIST */}
      <main className="max-w-7xl mx-auto px-6 mt-8">
        {filtered.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((app) => (
              <AppointmentCard key={app.id} appointment={app} />
            ))}
          </div>
        ) : (
          <EmptyState />
        )}
      </main>
    </div>
  );
}

/* ---------- TAB ---------- */
function TabButton({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`relative pb-2 text-sm font-semibold transition ${
        active ? "text-emerald-600" : "text-gray-400 hover:text-gray-600"
      }`}
    >
      {label}
      {active && (
        <div className="absolute left-0 bottom-0 w-full h-[2px] bg-emerald-500 rounded-full" />
      )}
    </button>
  );
}

/* ---------- CARD ---------- */
function AppointmentCard({ appointment }: { appointment: any }) {
  const statusMap: any = {
    Confirmado: {
      icon: <CheckCircle2 size={22} className="text-emerald-500" />,
      badge: "bg-emerald-50 text-emerald-600",
    },
    Concluído: {
      icon: <Clock3 size={22} className="text-blue-500" />,
      badge: "bg-blue-50 text-blue-600",
    },
    Cancelado: {
      icon: <XCircle size={22} className="text-red-500" />,
      badge: "bg-red-50 text-red-500",
    },
  };

  const status = statusMap[appointment.status];

  return (
    <div className="bg-white rounded-[28px] p-5 border border-gray-100 shadow-sm hover:shadow-md transition group">
      
      {/* TOP */}
      <div className="flex justify-between items-start mb-4">
        <div className="flex gap-3 items-center">
          <div className="w-11 h-11 flex items-center justify-center rounded-xl bg-slate-50 group-hover:bg-emerald-50 transition">
            {status.icon}
          </div>

          <div>
            <h4 className="font-semibold text-sm text-gray-800">
              {appointment.doctor}
            </h4>
            <p className="text-[10px] uppercase tracking-wider text-gray-400">
              {appointment.specialty}
            </p>
          </div>
        </div>

        <button className="text-gray-300 hover:text-gray-500">
          <MoreVertical size={18} />
        </button>
      </div>

      {/* INFO */}
      <div className="flex gap-6 py-3 border-y border-gray-50 mb-4 text-xs font-medium text-gray-600">
        <div className="flex items-center gap-2">
          <Calendar size={14} className="text-gray-400" />
          {appointment.date}
        </div>

        <div className="flex items-center gap-2">
          <Clock size={14} className="text-gray-400" />
          {appointment.time}
        </div>
      </div>

      {/* FOOTER */}
      <div className="flex justify-between items-center">
        <span
          className={`px-3 py-1 rounded-full text-[11px] font-semibold ${status.badge}`}
        >
          {appointment.status}
        </span>

        <button className="flex items-center gap-1 text-xs font-semibold text-gray-700 hover:text-emerald-600 transition">
          Detalhes <ChevronRight size={14} />
        </button>
      </div>
    </div>
  );
}

/* ---------- EMPTY ---------- */
function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-4 text-gray-300">
        <Calendar size={36} />
      </div>
      <h3 className="font-semibold text-gray-500">
        Nenhuma consulta encontrada
      </h3>
      <p className="text-sm text-gray-400 mt-1 max-w-[220px]">
        Você ainda não possui agendamentos nesta categoria.
      </p>
    </div>
  );
}