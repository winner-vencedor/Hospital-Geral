"use client";

import { PatientInfo, AppointmentInfo ,} from "@/features/appointaments/totens/types/index";
import { formatDatePT } from "@/shared/lib/formatters";

interface AppointmentSuccessProps {
  patient: PatientInfo;
  appt: AppointmentInfo;
  onReset: () => void;
}

export function AppointmentSuccess({ patient, appt, onReset }: AppointmentSuccessProps) {
  return (
    <div className="min-h-screen bg-emerald-50 flex items-center justify-center p-6">
      <div className="bg-white rounded-3xl shadow-2xl p-12 max-w-md w-full text-center">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <span className="text-4xl">✓</span>
        </div>
        <h2 className="text-2xl font-bold text-slate-800 mb-2">Consulta Agendada!</h2>
        <p className="text-slate-500 mb-6 text-sm">
          O seu agendamento foi registado com sucesso. Apresente este comprovativo na recepção.
        </p>
        <div className="bg-slate-50 rounded-2xl p-5 text-left space-y-2 mb-8">
          <div className="flex justify-between text-sm">
            <span className="text-slate-400">Paciente</span>
            <span className="font-semibold text-slate-700">{patient.fullName || "—"}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-slate-400">Departamento</span>
            <span className="font-semibold text-slate-700">{appt.department || "—"}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-slate-400">Data</span>
            <span className="font-semibold text-slate-700">{formatDatePT(appt.date)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-slate-400">Horário</span>
            <span className="font-semibold text-slate-700">{appt.startTime} – {appt.endTime}</span>
          </div>
        </div>
        <button
          onClick={onReset}
          className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl transition-colors"
        >
          Novo Agendamento
        </button>
      </div>
    </div>
  );
}