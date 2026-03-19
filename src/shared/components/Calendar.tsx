"use client"
import { useState } from "react";
import {DAYS,MONTHS} from "@/features/appointaments/totens/constants/index"

export function Calendar({
  value,
  onChange,
}: {
  value: string;
  onChange: (d: string) => void;
}) {
  const today = new Date();
  const selected = value ? new Date(value + "T12:00:00") : null;
  const [viewYear, setViewYear] = useState(selected?.getFullYear() ?? today.getFullYear());
  const [viewMonth, setViewMonth] = useState(selected?.getMonth() ?? today.getMonth());

  const firstDay = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const daysInPrev = new Date(viewYear, viewMonth, 0).getDate();

  const prevMonth = () => {
    if (viewMonth === 0) { setViewMonth(11); setViewYear(y => y - 1); }
    else setViewMonth(m => m - 1);
  };
  const nextMonth = () => {
    if (viewMonth === 11) { setViewMonth(0); setViewYear(y => y + 1); }
    else setViewMonth(m => m + 1);
  };

  const cells: { day: number; curr: boolean }[] = [];
  for (let i = firstDay - 1; i >= 0; i--) cells.push({ day: daysInPrev - i, curr: false });
  for (let d = 1; d <= daysInMonth; d++) cells.push({ day: d, curr: true });
  while (cells.length % 7 !== 0) cells.push({ day: cells.length - daysInMonth - firstDay + 1, curr: false });

  const fmt = (d: number) =>
    `${viewYear}-${String(viewMonth + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;

  const isSelected = (d: number) => selected && fmt(d) === value;
  const isToday = (d: number) =>
    viewYear === today.getFullYear() &&
    viewMonth === today.getMonth() &&
    d === today.getDate();

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-4 w-full">
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={prevMonth}
          className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-indigo-50 text-slate-500 hover:text-emerald-600 transition-colors"
        >
          ‹
        </button>
        <span className="text-sm font-semibold text-slate-700">
          {MONTHS[viewMonth]} {viewYear}
        </span>
        <button
          onClick={nextMonth}
          className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-indigo-50 text-slate-500 hover:text-emerald-600 transition-colors"
        >
          ›
        </button>
      </div>


      <div className="grid grid-cols-7 mb-1">
        {DAYS.map(d => (
          <div key={d} className="text-center text-[10px] font-bold text-slate-400 uppercase py-1">
            {d}
          </div>
        ))}
      </div>

      
      <div className="grid grid-cols-7 gap-y-1">
        {cells.map((c, i) => (
          <button
            key={i}
            disabled={!c.curr}
            onClick={() => c.curr && onChange(fmt(c.day))}
            className={[
              "mx-auto w-8 h-8 rounded-full text-xs font-medium transition-all duration-150",
              !c.curr ? "text-slate-300 cursor-default" : "cursor-pointer",
              c.curr && isSelected(c.day)
                ? "bg-emerald-600 text-white shadow-md"
                : c.curr && isToday(c.day)
                ? "border-2 border-emerald-400 text-emerald-600 font-bold"
                : c.curr
                ? "text-slate-700 hover:bg-emerald-50 hover:text-emerald-600"
                : "",
            ].join(" ")}
          >
            {c.day}
          </button>
        ))}
      </div>
    </div>
  );
}