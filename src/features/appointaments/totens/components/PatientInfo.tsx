
"use client";

import { Input } from "@/shared/components/Input";
import { Select } from "@/shared/components/Select";
import { SectionHeader } from "@/shared/components/SectionHeader";
import { User, Phone, Mail, CreditCard } from "lucide-react";
import { PatientInfo as PatientInfoType } from "@/features/appointaments/totens/types/index";

interface PatientInfoProps {
  patient: PatientInfoType;
  activeSection: "patient" | "appointment";
  setP: (k: keyof PatientInfoType) => (v: string) => void;
}

export function PantientInfon({ patient, activeSection, setP }: PatientInfoProps) {
  return (
    <div className={[
      "bg-white rounded-3xl shadow-xl p-6 flex flex-col gap-4",
      activeSection !== "patient" ? "hidden lg:flex" : "flex",
    ].join(" ")}>
      <SectionHeader icon={<User size={18} />} title="Dados do Paciente"/>

      <div className="grid grid-cols-1 gap-3 overflow-y-auto p-3" style={{ maxHeight: "calc(100vh - 280px)" }}>
        <Input label="Nome Completo" value={patient.fullName} onChange={setP("fullName")} placeholder="Ex: João Manuel Silva" icon={<User size={14} />} />

        <div className="grid grid-cols-2 gap-3">
          <Input label="Data de Nascimento" value={patient.birthDate} onChange={setP("birthDate")} type="date" icon={<CreditCard size={14}/>} />
          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Género</label>
            <Select value={patient.gender} onChange={setP("gender") as (v: string) => void} options={["Masculino", "Feminino"]} placeholder="Seleccionar" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Input label="Nº BI / NIF" value={patient.idNumber} onChange={setP("idNumber")} placeholder="0000000" icon={<CreditCard size={14} />} />
          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Tipo de Sangue</label>
            <Select value={patient.bloodType} onChange={setP("bloodType") as (v: string) => void} options={["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"]} placeholder="—" />
          </div>
        </div>

        <Input label="Telefone" value={patient.phone} onChange={setP("phone")} type="tel" placeholder="+244 952 085 664" icon={<Phone size={14} />} />
        <Input label="Email" value={patient.email} onChange={setP("email")} type="email" placeholder="paciente@email.com" icon={<Mail size={14} />} />

        <div className="flex flex-col gap-1">
          <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Alergias / Condições</label>
          <textarea
            value={patient.allergies}
            onChange={e => setP("allergies")(e.target.value)}
            placeholder="Ex: Penicilina, Aspirina, Diabetes tipo 2..."
            rows={2}
            className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-700 bg-white resize-none focus:outline-none focus:ring-2 focus:ring-emerald-400 transition"
          />
        </div>
      </div>
    </div>
  );
}