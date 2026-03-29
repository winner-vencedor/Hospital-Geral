"use client";

import React, { useState } from "react";
import { DM_Sans, DM_Mono } from "next/font/google";
import {
  ChevronLeft,
  Calendar,
  Clock,
  Stethoscope,
  CheckCircle2,
  User,
  Phone,
  CreditCard,
  ChevronRight,
  Activity,
} from "lucide-react";

const dm = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });
const mono = DM_Mono({ subsets: ["latin"], weight: ["400", "500"] });

// ─── DADOS ─────────────────────────────────────────────────────────────────────

const STEPS = ["Dados", "Especialidade", "Data & Hora", "Confirmação"];

const SPECIALTIES = [
  { id: 1, name: "Clínica Geral", icon: "🩺", slots: 12 },
  { id: 2, name: "Cardiologia", icon: "❤️", slots: 8 },
  { id: 3, name: "Pediatria", icon: "👶", slots: 6 },
  { id: 4, name: "Ortopedia", icon: "🦴", slots: 5 },
  { id: 5, name: "Ginecologia", icon: "🌸", slots: 7 },
  { id: 6, name: "Oftalmologia", icon: "👁️", slots: 4 },
  { id: 7, name: "Dermatologia", icon: "🧴", slots: 9 },
  { id: 8, name: "Neurologia", icon: "🧠", slots: 3 },
];

const DAYS = [
  { label: "Seg", date: 12 },
  { label: "Ter", date: 13 },
  { label: "Qua", date: 14 },
  { label: "Qui", date: 15 },
  { label: "Sex", date: 16 },
  { label: "Sáb", date: 17 },
  { label: "Dom", date: 18 },
];

const SLOTS_AM = ["07:30", "08:00", "08:30", "09:00", "09:30", "10:00", "10:30", "11:00", "11:30"];
const SLOTS_PM = ["14:00", "14:30", "15:00", "15:30", "16:00", "16:30", "17:00", "17:30"];
const UNAVAILABLE = ["08:00", "09:30", "14:30", "16:00"];

// ─── STEP INDICATOR ─────────────────────────────────────────────────────────────

function StepBar({ current }: { current: number }) {
  return (
    <div className="flex items-center gap-0 w-full">
      {STEPS.map((s, i) => (
        <React.Fragment key={i}>
          <div className="flex flex-col items-center gap-1 flex-1">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${
                i < current
                  ? "bg-emerald-500 text-white"
                  : i === current
                  ? "bg-[#0f0d13] text-white"
                  : "bg-gray-100 text-gray-400"
              }`}
            >
              {i < current ? <CheckCircle2 size={14} /> : i + 1}
            </div>
            <span
              className={`text-[10px] font-semibold hidden sm:block transition-colors ${
                i <= current ? "text-gray-700" : "text-gray-300"
              }`}
            >
              {s}
            </span>
          </div>
          {i < STEPS.length - 1 && (
            <div
              className={`flex-1 h-0.5 mb-4 sm:mb-5 transition-all duration-500 ${
                i < current ? "bg-emerald-500" : "bg-gray-100"
              }`}
            />
          )}
        </React.Fragment>
      ))}
    </div>
  );
}

// ─── STEP 1: DADOS DO PACIENTE ──────────────────────────────────────────────────

function StepDados({ onNext }: { onNext: () => void }) {
  const [form, setForm] = useState({ nome: "", bi: "", telefone: "" });
  const valid = form.nome.trim().length > 2 && form.bi.trim().length > 4 && form.telefone.trim().length > 8;

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h2 className="text-xl font-bold text-gray-900">Os seus dados</h2>
        <p className="text-sm text-gray-400 mt-1">Preencha os seus dados pessoais para continuar</p>
      </div>

      <div className="flex flex-col gap-4">
        {/* Nome */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Nome Completo</label>
          <div className="flex items-center gap-3 bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3.5 focus-within:border-emerald-400 focus-within:bg-white transition-all">
            <User size={16} className="text-gray-400 flex-shrink-0" />
            <input
              value={form.nome}
              onChange={e => setForm(f => ({ ...f, nome: e.target.value }))}
              placeholder="Ex: João Manuel Silva"
              className="bg-transparent text-sm outline-none text-gray-800 w-full placeholder:text-gray-300 font-medium"
            />
          </div>
        </div>

        {/* BI */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Número de BI</label>
          <div className="flex items-center gap-3 bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3.5 focus-within:border-emerald-400 focus-within:bg-white transition-all">
            <CreditCard size={16} className="text-gray-400 flex-shrink-0" />
            <input
              value={form.bi}
              onChange={e => setForm(f => ({ ...f, bi: e.target.value }))}
              placeholder="Ex: 007654321LA042"
              className={`${mono.className} bg-transparent text-sm outline-none text-gray-800 w-full placeholder:text-gray-300 placeholder:font-sans`}
            />
          </div>
        </div>

        {/* Telefone */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Contacto Telefónico</label>
          <div className="flex items-center gap-3 bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3.5 focus-within:border-emerald-400 focus-within:bg-white transition-all">
            <Phone size={16} className="text-gray-400 flex-shrink-0" />
            <span className={`${mono.className} text-sm text-gray-400 flex-shrink-0`}>+244</span>
            <div className="w-px h-4 bg-gray-200 flex-shrink-0" />
            <input
              value={form.telefone}
              onChange={e => setForm(f => ({ ...f, telefone: e.target.value }))}
              placeholder="9XX XXX XXX"
              type="tel"
              className={`${mono.className} bg-transparent text-sm outline-none text-gray-800 w-full placeholder:text-gray-300 placeholder:font-sans`}
            />
          </div>
        </div>
      </div>

      <button
        onClick={onNext}
        disabled={!valid}
        className="w-full bg-[#0f0d13] text-white py-4 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-gray-800 transition-all mt-2"
      >
        Continuar
        <ChevronRight size={16} />
      </button>
    </div>
  );
}

// ─── STEP 2: ESPECIALIDADE ──────────────────────────────────────────────────────

function StepEspecialidade({ onNext, onBack, selected, setSelected }: {
  onNext: () => void;
  onBack: () => void;
  selected: number | null;
  setSelected: (id: number) => void;
}) {
  return (
    <div className="flex flex-col gap-5">
      <div>
        <h2 className="text-xl font-bold text-gray-900">Escolha a especialidade</h2>
        <p className="text-sm text-gray-400 mt-1">Seleccione o departamento para a sua consulta</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {SPECIALTIES.map(s => (
          <button
            key={s.id}
            onClick={() => setSelected(s.id)}
            className={`flex flex-col items-start gap-2 p-4 rounded-2xl border-2 text-left transition-all ${
              selected === s.id
                ? "border-emerald-500 bg-emerald-50 shadow-sm shadow-emerald-100"
                : "border-gray-100 bg-gray-50 hover:border-gray-200 hover:bg-white"
            }`}
          >
            <span className="text-2xl">{s.icon}</span>
            <div>
              <p className="text-sm font-bold text-gray-800 leading-tight">{s.name}</p>
              <p className="text-[10px] text-gray-400 mt-0.5">{s.slots} vagas hoje</p>
            </div>
            {selected === s.id && (
              <div className="absolute top-3 right-3">
                <CheckCircle2 size={14} className="text-emerald-500" />
              </div>
            )}
          </button>
        ))}
      </div>

      <div className="flex gap-3 mt-2">
        <button
          onClick={onBack}
          className="flex-1 py-4 rounded-2xl border-2 border-gray-100 font-bold text-sm text-gray-500 hover:border-gray-200 hover:bg-gray-50 transition-all"
        >
          Voltar
        </button>
        <button
          onClick={onNext}
          disabled={!selected}
          className="flex-[2] bg-[#0f0d13] text-white py-4 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-gray-800 transition-all"
        >
          Continuar
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}

// ─── STEP 3: DATA & HORA ────────────────────────────────────────────────────────

function StepDataHora({ onNext, onBack, selectedDay, setSelectedDay, selectedTime, setSelectedTime }: {
  onNext: () => void;
  onBack: () => void;
  selectedDay: number | null;
  setSelectedDay: (d: number) => void;
  selectedTime: string | null;
  setSelectedTime: (t: string) => void;
}) {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-xl font-bold text-gray-900">Data e horário</h2>
        <p className="text-sm text-gray-400 mt-1">Escolha o dia e hora disponíveis</p>
      </div>

      {/* DIAS */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-2">
          <Calendar size={15} className="text-emerald-500" />
          <span className="text-xs font-bold text-gray-500 uppercase tracking-wide">Maio 2025</span>
        </div>
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {DAYS.map(d => (
            <button
              key={d.date}
              onClick={() => setSelectedDay(d.date)}
              className={`flex flex-col items-center min-w-[52px] py-3 rounded-2xl transition-all ${
                selectedDay === d.date
                  ? "bg-[#0f0d13] text-white shadow-md"
                  : "bg-gray-50 text-gray-500 border border-gray-100 hover:border-gray-200"
              }`}
            >
              <span className="text-[10px] font-semibold">{d.label}</span>
              <span className="font-bold text-sm mt-0.5">{d.date}</span>
            </button>
          ))}
        </div>
      </div>

      {/* HORÁRIOS */}
      {selectedDay && (
        <div className="flex flex-col gap-4">
          {/* Manhã */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Clock size={15} className="text-emerald-500" />
              <span className="text-xs font-bold text-gray-500 uppercase tracking-wide">Manhã</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {SLOTS_AM.map(t => {
                const unavail = UNAVAILABLE.includes(t);
                return (
                  <button
                    key={t}
                    onClick={() => !unavail && setSelectedTime(t)}
                    disabled={unavail}
                    className={`px-4 py-2.5 rounded-xl text-sm font-bold transition-all ${
                      selectedTime === t
                        ? "bg-emerald-500 text-white shadow-sm"
                        : unavail
                        ? "bg-gray-50 text-gray-200 cursor-not-allowed line-through"
                        : "bg-gray-50 text-gray-600 border border-gray-100 hover:border-emerald-300 hover:bg-emerald-50"
                    }`}
                  >
                    <span className={mono.className}>{t}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tarde */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Clock size={15} className="text-orange-400" />
              <span className="text-xs font-bold text-gray-500 uppercase tracking-wide">Tarde</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {SLOTS_PM.map(t => {
                const unavail = UNAVAILABLE.includes(t);
                return (
                  <button
                    key={t}
                    onClick={() => !unavail && setSelectedTime(t)}
                    disabled={unavail}
                    className={`px-4 py-2.5 rounded-xl text-sm font-bold transition-all ${
                      selectedTime === t
                        ? "bg-emerald-500 text-white shadow-sm"
                        : unavail
                        ? "bg-gray-50 text-gray-200 cursor-not-allowed line-through"
                        : "bg-gray-50 text-gray-600 border border-gray-100 hover:border-emerald-300 hover:bg-emerald-50"
                    }`}
                  >
                    <span className={mono.className}>{t}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Legenda */}
          <div className="flex items-center gap-4 pt-1">
            <div className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              <span className="text-[10px] text-gray-400">Disponível</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-gray-200" />
              <span className="text-[10px] text-gray-400">Ocupado</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-emerald-200" />
              <span className="text-[10px] text-gray-400">Seleccionado</span>
            </div>
          </div>
        </div>
      )}

      <div className="flex gap-3">
        <button
          onClick={onBack}
          className="flex-1 py-4 rounded-2xl border-2 border-gray-100 font-bold text-sm text-gray-500 hover:border-gray-200 hover:bg-gray-50 transition-all"
        >
          Voltar
        </button>
        <button
          onClick={onNext}
          disabled={!selectedDay || !selectedTime}
          className="flex-[2] bg-[#0f0d13] text-white py-4 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-gray-800 transition-all"
        >
          Continuar
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}

// ─── STEP 4: CONFIRMAÇÃO ────────────────────────────────────────────────────────

function StepConfirmacao({ onBack, specialtyId, day, time }: {
  onBack: () => void;
  specialtyId: number | null;
  day: number | null;
  time: string | null;
}) {
  const [confirmed, setConfirmed] = useState(false);
  const specialty = SPECIALTIES.find(s => s.id === specialtyId);

  if (confirmed) {
    return (
      <div className="flex flex-col items-center gap-6 py-8 text-center">
        <div className="w-20 h-20 rounded-full bg-emerald-500 flex items-center justify-center shadow-xl shadow-emerald-200">
          <CheckCircle2 size={36} className="text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Consulta Marcada!</h2>
          <p className="text-sm text-gray-400 mt-2">Receberá uma confirmação por SMS com os detalhes da consulta.</p>
        </div>
        <div className="w-full bg-gray-50 rounded-2xl p-5 border border-gray-100 text-left space-y-3">
          <InfoRow label="Especialidade" value={specialty?.name ?? "—"} />
          <InfoRow label="Data" value={`${day} de Maio de 2025`} />
          <InfoRow label="Hora" value={time ?? "—"} mono />
          <InfoRow label="Nº Consulta" value="C-0847" mono />
        </div>
        <button
          onClick={() => window.location.reload()}
          className="w-full bg-[#0f0d13] text-white py-4 rounded-2xl font-bold text-sm hover:bg-gray-800 transition-all"
        >
          Nova Marcação
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h2 className="text-xl font-bold text-gray-900">Confirmar marcação</h2>
        <p className="text-sm text-gray-400 mt-1">Verifique os dados antes de confirmar</p>
      </div>

      <div className="bg-gray-50 rounded-2xl p-5 border border-gray-100 space-y-4">
        <div className="flex items-center gap-3 pb-4 border-b border-gray-100">
          <div className="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center text-xl">
            {specialty?.icon}
          </div>
          <div>
            <p className="font-bold text-sm text-gray-800">{specialty?.name}</p>
            <p className="text-xs text-gray-400">Hospital Geral de Luanda</p>
          </div>
        </div>
        <InfoRow label="Data" value={`${day} de Maio de 2025`} />
        <InfoRow label="Hora" value={time ?? "—"} mono />
        <InfoRow label="Tipo" value="Consulta de rotina" />
      </div>

      <div className="bg-amber-50 border border-amber-100 rounded-2xl p-4">
        <p className="text-xs text-amber-700 font-medium leading-relaxed">
          ⚠️ Em caso de falta, por favor cancele com pelo menos 2 horas de antecedência para libertar a vaga para outros utentes.
        </p>
      </div>

      <div className="flex gap-3 mt-2">
        <button
          onClick={onBack}
          className="flex-1 py-4 rounded-2xl border-2 border-gray-100 font-bold text-sm text-gray-500 hover:border-gray-200 hover:bg-gray-50 transition-all"
        >
          Voltar
        </button>
        <button
          onClick={() => setConfirmed(true)}
          className="flex-[2] bg-emerald-500 text-white py-4 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-100"
        >
          Confirmar
          <CheckCircle2 size={16} />
        </button>
      </div>
    </div>
  );
}

function InfoRow({ label, value, mono: isMono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="flex justify-between items-center">
      <span className="text-xs text-gray-400 font-medium">{label}</span>
      <span className={`text-sm font-bold text-gray-800 ${isMono ? mono.className : ""}`}>{value}</span>
    </div>
  );
}

// ─── SIDEBAR RESUMO (DESKTOP) ───────────────────────────────────────────────────

function SidebarResumo({ step, specialtyId, day, time }: {
  step: number;
  specialtyId: number | null;
  day: number | null;
  time: string | null;
}) {
  const specialty = SPECIALTIES.find(s => s.id === specialtyId);

  return (
    <aside className="hidden lg:flex flex-col gap-4 lg:col-span-4">
      <div className="bg-[#0f0d13] text-white rounded-3xl p-6 sticky top-6">
        <div className="flex items-center gap-3 mb-6 pb-5 border-b border-white/10">
          <div className="w-9 h-9 rounded-xl bg-emerald-500 flex items-center justify-center">
            <Activity size={18} className="text-white" />
          </div>
          <div>
            <p className="font-bold text-sm">HGL Sistema</p>
            <p className="text-[10px] text-white/40">Agendamento de Consultas</p>
          </div>
        </div>

        <p className="text-xs text-white/40 font-semibold uppercase tracking-wide mb-4">Resumo</p>

        <div className="space-y-4">
          <ResumoItem
            icon={<Stethoscope size={14} />}
            label="Especialidade"
            value={specialty ? `${specialty.icon} ${specialty.name}` : "—"}
            done={!!specialty}
          />
          <ResumoItem
            icon={<Calendar size={14} />}
            label="Data"
            value={day ? `${day} de Maio, 2025` : "—"}
            done={!!day}
          />
          <ResumoItem
            icon={<Clock size={14} />}
            label="Hora"
            value={time ?? "—"}
            done={!!time}
            mono
          />
        </div>

        {step === 3 && specialty && day && time && (
          <div className="mt-6 pt-5 border-t border-white/10">
            <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-2xl p-4">
              <p className="text-xs text-emerald-400 font-semibold">Pronto para confirmar</p>
              <p className="text-[11px] text-white/50 mt-1">Avance para o último passo</p>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}

function ResumoItem({ icon, label, value, done, mono: isMono }: {
  icon: React.ReactNode;
  label: string;
  value: string;
  done: boolean;
  mono?: boolean;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className={`p-2 rounded-xl flex-shrink-0 ${done ? "bg-emerald-500/20 text-emerald-400" : "bg-white/5 text-white/20"}`}>
        {icon}
      </div>
      <div>
        <p className="text-[10px] text-white/30 font-medium">{label}</p>
        <p className={`text-sm font-bold mt-0.5 ${done ? "text-white" : "text-white/20"} ${isMono ? mono.className : ""}`}>
          {value}
        </p>
      </div>
    </div>
  );
}

// ─── MAIN ──────────────────────────────────────────────────────────────────────

export default function BookAppointment() {
  const [step, setStep] = useState(0);
  const [specialtyId, setSpecialtyId] = useState<number | null>(null);
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  const next = () => setStep(s => Math.min(s + 1, STEPS.length - 1));
  const back = () => setStep(s => Math.max(s - 1, 0));

  return (
    <div className={`${dm.className} min-h-screen bg-[#f8f7fa] text-gray-900 pb-12`}>

      {/* HEADER */}
      <header className="w-full pt-8 pb-5 px-6 max-w-5xl mx-auto flex items-center gap-4">
        {step > 0 && (
          <button
            onClick={back}
            className="p-2.5 bg-white border border-gray-200 rounded-xl shadow-sm hover:border-gray-300 transition flex-shrink-0"
          >
            <ChevronLeft size={18} className="text-gray-600" />
          </button>
        )}
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-emerald-500 flex items-center justify-center">
            <Activity size={16} className="text-white" />
          </div>
          <div>
            <p className="font-bold text-sm leading-tight text-gray-900">Agendar Consulta</p>
            <p className="text-[10px] text-gray-400">Hospital Geral de Luanda</p>
          </div>
        </div>
      </header>

      {/* STEP BAR */}
      <div className="px-6 max-w-5xl mx-auto mb-8">
        <StepBar current={step} />
      </div>

      {/* CONTENT */}
      <main className="max-w-5xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8">

        {/* FORM AREA */}
        <div className="lg:col-span-8 bg-white rounded-3xl p-6 md:p-8 border border-gray-100 shadow-sm">
          {step === 0 && <StepDados onNext={next} />}
          {step === 1 && (
            <StepEspecialidade
              onNext={next}
              onBack={back}
              selected={specialtyId}
              setSelected={setSpecialtyId}
            />
          )}
          {step === 2 && (
            <StepDataHora
              onNext={next}
              onBack={back}
              selectedDay={selectedDay}
              setSelectedDay={setSelectedDay}
              selectedTime={selectedTime}
              setSelectedTime={setSelectedTime}
            />
          )}
          {step === 3 && (
            <StepConfirmacao
              onBack={back}
              specialtyId={specialtyId}
              day={selectedDay}
              time={selectedTime}
            />
          )}
        </div>

        {/* SIDEBAR DESKTOP */}
        <SidebarResumo step={step} specialtyId={specialtyId} day={selectedDay} time={selectedTime} />
      </main>
    </div>
  );
}
