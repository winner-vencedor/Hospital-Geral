

import { ReactNode } from "react";

interface SectionHeaderProps {
  icon: ReactNode; 
  title: string;
}
export function SectionHeader({ icon, title}: SectionHeaderProps) {
  return (
    <div className="flex items-center gap-3 mb-5">
       {icon}
      <div>
        <h2 className="text-base font-bold text-slate-800">{title}</h2>
      </div>
    </div>
  );
}
