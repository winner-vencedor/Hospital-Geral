"use client";

import { HeaderTotens } from "@/features/appointaments/totens/components/Header";
import { AppointmentInfo } from "@/features/appointaments/totens/components/Appointment";
import { PantientInfon } from "@/features/appointaments/totens/components/PatientInfo";
import { useAppointmentForm } from "@/features/appointaments/totens/hooks/useAppointmentForm";
import { AppointmentSuccess } from "@/features/appointaments/totens/components/AppointmentSuccess";

export default function AppointmentTotens() {
  const {
    patient,
    appt,
    submitted,
    activeSection,
    setP,
    setA,
    setSubmitted,
    setActiveSection,
    reset,
  } = useAppointmentForm();

  if (submitted) {
    return <AppointmentSuccess patient={patient} appt={appt} onReset={reset} />;
  }

  return (
    <div className={"min-h-screen bg-linear-to-tr from-emerald-200 to-white  flex-col hidden lg:flex  "}>
      <HeaderTotens />

      <main className="flex-1 px-6 pb-8 flex flex-col">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 flex-1">
          <PantientInfon
            patient={patient}
            activeSection={activeSection}
            setP={setP}
          />
          <AppointmentInfo />
        </div>

        <div className="flex gap-4 mt-6 max-w-lg mx-auto w-full">
          <button
            onClick={reset} // ✅ corrigido — usa reset() do hook
            className="flex-1 py-3.5 rounded-2xl text-emerald-500 bg-white hover:bg-white/30  font-semibold transition-all text-sm"
          >
            Cancelar
          </button>
          <button
            onClick={() => setSubmitted(true)}
            // disabled={!patient.fullName || !appt.department || !appt.date}
            className="flex-2 py-3.5 rounded-2xl bg-white hover:bg-white/30 text-emerald-500 font-bold transition-all text-sm shadow-lg disabled:opacity-40 disabled:cursor-not-allowed"
          >
            ✓ Confirmar Agendamento
          </button>
        </div>

        {(!patient.fullName || !appt.department || !appt.date) && (
          <p className="text-center text-white font-semibold text-xs mt-2">
            * Nome do paciente, departamento e data são obrigatórios
          </p>
        )}
      </main>
    </div>
  );
}
