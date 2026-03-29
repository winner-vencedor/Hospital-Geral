"use client";

import React from "react";
import { Roboto } from "next/font/google";
import { useLogout } from "@/shared/hooks/useLogout";
import {
  BarChart3,
  TrendingUp,
  UserX,
  FileDown,
  Users,
  ArrowUpRight,
  ArrowDownRight,
  Building2,
  LogOut
} from "lucide-react";

const roboto = Roboto({ subsets: ["latin"], weight: ["400", "500", "700"] });

export default function AdminDashboard() {
  const { logout } = useLogout(); // 🔥 logout real

  const stats = [
    { label: "Atendidas", value: "1,284", growth: "+12%", icon: <TrendingUp size={20} />, color: "text-emerald-600", bg: "bg-emerald-50" },
    { label: "Falhadas/Faltas", value: "84", growth: "-5%", icon: <UserX size={20} />, color: "text-red-600", bg: "bg-red-50" },
    { label: "Total Pacientes", value: "3,420", growth: "+18%", icon: <Users size={20} />, color: "text-blue-600", bg: "bg-blue-50" },
  ];

  const departmentAverages = [
    { dept: "Cardiologia", avg: "42", color: "bg-purple-400" },
    { dept: "Clínico Geral", avg: "68", color: "bg-emerald-400" },
    { dept: "Ortopedia", avg: "31", color: "bg-blue-400" },
    { dept: "Dermatologia", avg: "25", color: "bg-amber-400" },
  ];

  return (
    <div className={`${roboto.className} min-h-screen bg-slate-50 text-gray-900 pb-10`}>
      
      {/* HEADER */}
      <header className="max-w-7xl mx-auto px-6 pt-8 pb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        
        <div>
          <h1 className="text-2xl font-bold text-[#3F3347]">
            Painel Administrativo
          </h1>
          <p className="text-sm text-gray-400 font-medium">
            Relatórios e Performance da Clínica
          </p>
        </div>

        {/* ACTIONS */}
        <div className="flex items-center gap-3">
          
          {/* BOTÃO RELATÓRIO */}
          <button className="flex items-center gap-2 bg-[#3F3347] text-white px-6 py-3 rounded-2xl font-bold text-sm hover:bg-[#2d2533] transition shadow-lg shadow-purple-100 active:scale-95">
            <FileDown size={18} />
            Gerar Relatório
          </button>

          {/* 🔥 LOGOUT */}
          <button
            onClick={logout}
            className="flex items-center gap-2 px-4 py-3 bg-white border border-gray-100 rounded-2xl text-sm font-semibold text-gray-500 hover:text-red-500 hover:border-red-200 hover:bg-red-50 transition-all"
          >
            <LogOut size={18} />
            <span className="hidden md:block">Sair</span>
          </button>

        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 space-y-8">
        
        {/* STATS */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map((stat, i) => (
            <div key={i} className="bg-white p-6 rounded-[32px] border border-gray-100 shadow-sm">
              <div className="flex justify-between items-start mb-4">
                <div className={`p-3 rounded-2xl ${stat.bg} ${stat.color}`}>
                  {stat.icon}
                </div>
                <span className={`flex items-center text-[10px] font-bold ${stat.growth.startsWith('+') ? 'text-emerald-500' : 'text-red-500'}`}>
                  {stat.growth}
                  {stat.growth.startsWith('+') ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                </span>
              </div>
              <h3 className="text-gray-400 text-xs font-bold uppercase tracking-wider">
                {stat.label}
              </h3>
              <p className="text-3xl font-bold mt-1 text-gray-800">
                {stat.value}
              </p>
            </div>
          ))}
        </section>

        {/* CONTENT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* DEPARTAMENTOS */}
          <section className="lg:col-span-5 bg-white p-8 rounded-[40px] border border-gray-100 shadow-sm">
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2 bg-slate-50 rounded-lg">
                <Building2 size={20} className="text-gray-400" />
              </div>
              <h2 className="font-bold text-lg">Média por Departamento</h2>
            </div>

            <div className="space-y-6">
              {departmentAverages.map((item, i) => (
                <div key={i}>
                  <div className="flex justify-between text-sm font-bold mb-2">
                    <span className="text-gray-600">{item.dept}</span>
                    <span className="text-gray-400">{item.avg} cons./dia</span>
                  </div>
                  <div className="w-full h-2 bg-slate-50 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${item.color}`}
                      style={{ width: `${(Number(item.avg) / 80) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* GRÁFICO */}
          <section className="lg:col-span-7 bg-white p-8 rounded-[40px] border border-gray-100 shadow-sm">
            <div className="flex justify-between items-center mb-8">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-slate-50 rounded-lg">
                  <BarChart3 size={20} className="text-gray-400" />
                </div>
                <h2 className="font-bold text-lg">Fluxo de Consultas</h2>
              </div>
            </div>

            <div className="flex items-end justify-between h-48 gap-2">
              {[40, 70, 45, 90, 65, 80, 50].map((h, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-2 group">
                  <div
                    className="w-full bg-slate-100 rounded-t-xl hover:bg-emerald-400 transition relative"
                    style={{ height: `${h}%` }}
                  />
                  <span className="text-[10px] text-gray-300 font-bold">
                    {"SMTWTFS"[i]}
                  </span>
                </div>
              ))}
            </div>
          </section>

        </div>
      </main>
    </div>
  );
}