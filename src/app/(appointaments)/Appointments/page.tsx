"use client";
import React, { useState } from "react";
import { Roboto } from "next/font/google";
import { 
  ChevronLeft, 
  Calendar as CalendarIcon, 
  Clock, 
  User, 
  Stethoscope, 
  CheckCircle2,
  ChevronRight
} from "lucide-react";

const roboto = Roboto({ subsets: ["latin"], weight: ["400", "500", "700"] });

export default function BookAppointment() {
  const [step, setStep] = useState(1);
  
  const categories = ["Clínico Geral", "Cardiologia", "Dermatologia", "Ortopedia"];
  const timeSlots = ["09:00", "09:30", "10:00", "10:30", "11:00", "14:00", "14:30"];

  return (
    <div className={`${roboto.className} min-h-screen bg-slate-50 text-gray-900 pb-10`}>
      {/* HEADER VOLTAR */}
      <header className="w-full pt-8 pb-4 px-6 max-w-7xl mx-auto flex items-center gap-4">
        <button className="p-2 bg-white rounded-full shadow-sm hover:bg-gray-50 transition-colors">
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-xl font-bold">Agendar Consulta</h1>
      </header>

      <main className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 mt-4">
        
        {/* COLUNA ESQUERDA: FORMULÁRIO (8 colunas) */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          
          {/* 1. Seleção de Especialidade */}
          <section className="bg-white p-6 rounded-[32px] shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 mb-4 text-emerald-600">
              <Stethoscope size={20} />
              <h2 className="font-bold">Selecione a Especialidade</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {categories.map((cat) => (
                <button 
                  key={cat}
                  className="px-4 py-3 rounded-2xl border border-gray-100 text-sm font-medium hover:border-emerald-500 hover:bg-emerald-50 transition-all text-center"
                >
                  {cat}
                </button>
              ))}
            </div>
          </section>

          {/* 2. Seleção de Data (Calendário Inline) */}
          <section className="bg-white p-6 rounded-[32px] shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 mb-4 text-emerald-600">
              <CalendarIcon size={20} />
              <h2 className="font-bold">Data da Consulta</h2>
            </div>
            {/* Simulação de Calendário */}
            <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
              {[15, 16, 17, 18, 19, 20, 21].map((dia) => (
                <button 
                  key={dia}
                  className={`flex flex-col items-center min-w-[65px] py-4 rounded-3xl border transition-all ${dia === 17 ? 'bg-[#3F3347] text-white border-[#3F3347]' : 'bg-slate-50 border-transparent text-gray-500'}`}
                >
                  <span className="text-[10px] uppercase opacity-60">Mar</span>
                  <span className="text-lg font-bold">{dia}</span>
                </button>
              ))}
            </div>
          </section>

          {/* 3. Horários Disponíveis */}
          <section className="bg-white p-6 rounded-[32px] shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 mb-4 text-emerald-600">
              <Clock size={20} />
              <h2 className="font-bold">Horários Disponíveis</h2>
            </div>
            <div className="flex flex-wrap gap-3">
              {timeSlots.map((time) => (
                <button 
                  key={time}
                  className="px-6 py-3 rounded-full bg-slate-50 border border-transparent hover:border-emerald-500 font-bold text-sm transition-all"
                >
                  {time}
                </button>
              ))}
            </div>
          </section>
        </div>

        {/* COLUNA DIREITA: RESUMO E CONFIRMAÇÃO (4 colunas) */}
        <aside className="lg:col-span-4 flex flex-col gap-6">
          <div className="bg-white p-8 rounded-[40px] shadow-lg border border-gray-100 sticky top-6">
            <h2 className="text-xl font-bold mb-6">Resumo do Agendamento</h2>
            
            <div className="space-y-6">
              <SummaryItem 
                icon={<User size={18} />} 
                label="Médico" 
                value="Dr. Ronald Richards" 
              />
              <SummaryItem 
                icon={<Stethoscope size={18} />} 
                label="Especialidade" 
                value="Cardiologia" 
              />
              <SummaryItem 
                icon={<CalendarIcon size={18} />} 
                label="Data" 
                value="17 de Março, 2024" 
              />
              <SummaryItem 
                icon={<Clock size={18} />} 
                label="Horário" 
                value="10:00 AM" 
              />
            </div>

            <div className="mt-8 pt-6 border-t border-gray-100">
              <div className="flex justify-between items-center mb-6">
                <span className="text-gray-400 font-medium">Taxa de Consulta</span>
                <span className="text-2xl font-bold text-emerald-600">R$ 150</span>
              </div>
              
              <button className="w-full bg-[#3F3347] text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-[#2d2533] transition-all shadow-xl shadow-purple-100">
                Confirmar Agendamento
                <CheckCircle2 size={20} />
              </button>
              
              <p className="text-[10px] text-gray-400 text-center mt-4">
                Ao confirmar, você concorda com nossos termos de cancelamento.
              </p>
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
}

// Componente auxiliar para os itens do resumo
function SummaryItem({ icon, label, value }: { icon: any, label: string, value: string }) {
  return (
    <div className="flex items-start gap-4">
      <div className="p-2.5 bg-slate-50 rounded-xl text-emerald-600">
        {icon}
      </div>
      <div>
        <p className="text-xs text-gray-400 font-medium">{label}</p>
        <p className="text-sm font-bold text-gray-800">{value}</p>
      </div>
    </div>
  );
}