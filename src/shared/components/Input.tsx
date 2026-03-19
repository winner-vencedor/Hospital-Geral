import { ReactNode } from "react";
interface InputProps{
     label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  placeholder?: string;
  icon: ReactNode; 
}

export function Input({ label, value, onChange, type = "text", placeholder, icon }: InputProps) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">{label}</label>
      <div className="relative">
        {icon && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">{icon}</span>
        )}
        <input
          type={type}
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder={placeholder}
          className={[
            "w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 bg-white",
            "focus:outline-none focus:ring-2 focus:ring-emerald-300 focus:border-transparent transition",
            icon ? "pl-8" : "",
          ].join(" ")}
        />
      </div>
    </div>
  );
}
