import { Calendar } from "@/shared/components/Calendar";
import { CalendarDays } from "lucide-react";
import {
  DEPARTMENTS,
  APPT_TYPES,
  TIMES,
} from "@/features/appointaments/totens/constants/index";
import { Select } from "@/shared/components/Select";
import { SectionHeader } from "@/shared/components/SectionHeader";
import { useAppointmentForm } from "@/features/appointaments/totens/hooks/useAppointmentForm";
import { formatDatePT } from "@/shared/lib/formatters";
import { BookOpen } from "lucide-react";

export function AppointmentInfo() {
  const {
    appt,
    activeSection,
    setA,
  } = useAppointmentForm();
  return (
    <div
      className={[
        "bg-white rounded-3xl shadow-xl p-8 flex flex-col gap-3",
        activeSection !== "appointment" ? "hidden lg:flex" : "flex",
      ].join(" ")}
    >
      <SectionHeader
        icon={<BookOpen />}
        title="Dados da Consulta"
      />

      <div
        className="flex flex-col gap-3 overflow-y-auto p-4"
        style={{ maxHeight: "calc(100vh - 280px)" }}
      >
        <div className="grid grid-cols-2 gap-3">
          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
              Departamento
            </label>
            <Select
              value={appt.department}
              onChange={(v) => {
                setA("department")(v);
                setA("doctor")("");
              }}
              options={DEPARTMENTS}
              placeholder="Seleccionar"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
              Tipo
            </label>
            <Select
              value={appt.type}
              onChange={setA("type") as (v: string) => void}
              options={APPT_TYPES}
              placeholder="Seleccionar"
            />
          </div>
        </div>


        {/* All day toggle */}
        <div className="flex items-center justify-between bg-slate-50 rounded-xl px-4 py-3">
          <div>
            <p className="text-sm font-semibold text-slate-700">Dia completo</p>
            <p className="text-xs text-slate-400">Sem horário definido</p>
          </div>
          <button
            onClick={() => setA("allDay")(!appt.allDay)}
            className={[
              "relative w-12 h-6 rounded-full transition-colors duration-200",
              appt.allDay ? "bg-emerald-600" : "bg-slate-300",
            ].join(" ")}
          >
            <span
              className={[
                "absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-200",
                appt.allDay ? "translate-x-6" : "translate-x-0.5",
              ].join(" ")}
            />
          </button>
        </div>

        {/* Date field */}
        <div className="flex flex-col gap-1">
          <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
            Data
          </label>
          <div className="flex items-center gap-2 px-3 py-2.5 rounded-xl border-2 border-emerald-400 bg-emerald-50">
            <span className="text-emerald-500"><CalendarDays/></span>
            <span className="text-sm font-medium text-slate-700 flex-1">
              {appt.date ? formatDatePT(appt.date) : "Seleccione uma data"}
            </span>
          </div>
        </div>

        <Calendar
          value={appt.date}
          onChange={setA("date") as (v: string) => void}
        />

        {!appt.allDay && (
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                Início
              </label>
              <Select
                value={appt.startTime}
                onChange={setA("startTime") as (v: string) => void}
                options={TIMES}
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                Fim
              </label>
              <Select
                value={appt.endTime}
                onChange={setA("endTime") as (v: string) => void}
                options={TIMES}
              />
            </div>
          </div>
        )}

        <div className="flex flex-col gap-1">
          <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
            Observações
          </label>
          <textarea
            value={appt.notes}
            onChange={(e) => setA("notes")(e.target.value)}
            placeholder="Motivo da consulta, sintomas, informações adicionais..."
            rows={3}
            className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-700 bg-white resize-none focus:outline-none focus:ring-2 focus:ring-emerald-400 transition"
          />
        </div>
      </div>
    </div>
  );
}
