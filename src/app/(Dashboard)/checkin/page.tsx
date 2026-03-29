"use client";

import React, { useState } from "react";
import { Roboto } from "next/font/google";
import { useLogout } from "@/shared/hooks/useLogout";
import {
  Search,
  UserCheck,
  Clock,
  MoreHorizontal,
  Filter,
  LogOut,
  CalendarCheck,
  X,
} from "lucide-react";

const roboto = Roboto({ subsets: ["latin"], weight: ["400", "500", "700"] });

export default function DeskCheckIn() {
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [code, setCode] = useState("");
  const [pacients, setPacients] = useState([
    { id: 1, name: "Marcos Oliveira", time: "09:00", doctor: "Dr. Richards", status: "Aguardando", type: "Retorno" },
    { id: 2, name: "Beatriz Santos", time: "09:30", doctor: "Dra. Anna", status: "Checked-in", type: "Primeira Vez" },
    { id: 3, name: "João Pereira", time: "10:00", doctor: "Dr. Richards", status: "Atrasado", type: "Exame" },
  ]);

  const { logout } = useLogout();

  const filtered = pacients.filter((p) =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  /* 🔥 SIMULA CHECAR AGENDA */
  const handleCheckAgenda = () => {
    if (!code) return;

    const newPatient = {
      id: Date.now(),
      name: "Novo Paciente",
      time: "11:30",
      doctor: "Dr. Agenda",
      status: "Checked-in",
      type: "Agenda",
    };

    setPacients((prev) => [newPatient, ...prev]);
    setCode("");
    setIsModalOpen(false);
  };

  return (
    <div className={`${roboto.className} min-h-screen bg-[#F8FAFC]`}>
      
      {/* HEADER */}
      <header className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
          <div>
            <h1 className="text-xl font-bold text-[#3F3347]">
              Painel de Check-in
            </h1>
            <p className="text-xs text-gray-400">Controle de fluxo • 12 Mai</p>
          </div>

          <div className="flex items-center gap-3">
            
            {/* BOTÃO NOVO */}
            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-2 bg-[#3F3347] text-white px-4 py-2 rounded-xl text-sm font-semibold hover:opacity-90 transition"
            >
              <CalendarCheck size={16} />
              Checar Agenda
            </button>

            <button
              onClick={logout}
              className="p-2 bg-slate-50 hover:bg-red-50 text-gray-500 hover:text-red-500 rounded-xl"
            >
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </header>

      {/* MAIN */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        
        {/* BUSCA */}
        <section className="bg-white p-4 rounded-2xl shadow-sm mb-6 flex gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Buscar paciente..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-50 rounded-xl py-3 pl-12 text-sm outline-none"
            />
          </div>
        </section>

        {/* TABELA */}
        <div className="bg-white rounded-2xl overflow-hidden">
          <table className="w-full">
            <tbody>
              {filtered.map((p) => (
                <tr key={p.id} className="border-b">
                  <td className="p-4">{p.name}</td>
                  <td>{p.time}</td>
                  <td>{p.doctor}</td>
                  <td>{p.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>

      {/* 🔥 MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          
          <div className="bg-white w-full max-w-sm rounded-3xl p-6 shadow-xl animate-fadeIn">
            
            {/* HEADER */}
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-lg">Checar Agenda</h3>
              <button onClick={() => setIsModalOpen(false)}>
                <X size={20} />
              </button>
            </div>

            {/* INPUT */}
            <input
              type="text"
              placeholder="Digite o código da agenda..."
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="w-full bg-slate-50 rounded-xl px-4 py-3 text-sm outline-none mb-4"
            />

            {/* ACTION */}
            <button
              onClick={handleCheckAgenda}
              className="w-full bg-emerald-500 text-white py-3 rounded-xl font-semibold hover:bg-emerald-600 transition"
            >
              Confirmar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}