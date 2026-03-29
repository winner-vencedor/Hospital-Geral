



// "use client";
// import { Roboto } from "next/font/google";
// import { useSession } from "@/shared/hooks/useSession";
// import { 
//   BellDot, 
//   ChevronRight, 
//   Calendar, 
//   Search, 
//   Stethoscope, 
//   Activity, 
//   Dna 
// } from "lucide-react";

// const roboto = Roboto({ subsets: ["latin"], weight: ["400", "500", "700"] });

// export default function MobileNav() {
//   const { user } = useSession();

//   const calendario = [
//     { day: "S", date: "8" },
//     { day: "M", date: "9" },
//     { day: "W", date: "10" },
//     { day: "T", date: "11" },
//     { day: "T", date: "12" },
//     { day: "F", date: "13" },
//   ];

//   const initials = user?.email ? user.email.slice(0, 2).toUpperCase() : "JJ";

//   return (
//     <div className={`${roboto.className} min-h-screen bg-slate-50 text-gray-900 pb-10`}>
//       {/* HEADER */}
//       <header className="w-full pt-12 pb-6 px-6 flex justify-between items-center md:hidden">
//         <div className="flex items-center gap-3 bg-white rounded-full p-1.5 pr-6 shadow-sm border border-gray-100">
//           <div className="w-10 h-10 flex justify-center items-center rounded-full bg-[#E8E1EF] text-gray-900 font-bold">
//             {initials}
//           </div>
//           <div className="flex flex-col">
//             <h3 className="text-sm font-bold leading-tight">{user?.name}</h3>
//             <p className="text-[10px] text-gray-400 font-medium">{user?.email}</p>
//           </div>
//         </div>

//         <div className="flex items-center gap-2">
//           <button className="p-3 bg-white rounded-full shadow-sm text-gray-600 active:scale-95 transition-transform">
//             <Search size={20} />
//           </button>
//           <button className="p-3 bg-white rounded-full shadow-sm text-gray-600 active:scale-95 transition-transform">
//             <BellDot size={20} />
//           </button>
//         </div>
//       </header>

//       {/* CONTEÚDO PRINCIPAL */}
//       <main className="flex px-6 flex-col gap-8">
        
//         {/* SEÇÃO CALENDÁRIO */}
//         <section className="flex flex-col gap-4">
//           <div className="flex justify-between items-center">
//             <h2 className="text-xl font-bold tracking-tight">Today 12 May</h2>
//             <Calendar size={20} className="text-gray-400" />
//           </div>

//           <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
//             {calendario.map((item, i) => (
//               <div 
//                 key={i} 
//                 className={`flex flex-col items-center min-w-13.75 py-4 rounded-full border transition-all ${item.date === "12" 
//                   ? "bg-emerald-500 border-none text-white shadow-lg shadow-purple-100" 
//                   : "bg-slate-200 border-gray-100 text-gray-400"}`}
//               >
//                 <span className="text-[10px] font-medium opacity-60 mb-1">{item.day}</span>
//                 <span className="text-sm font-bold">{item.date}</span>
//               </div>
//             ))}
//           </div>
//         </section>

//         {/* BANNER DE AGENDAMENTO */}
//         <div className="bg-emerald-400 text-white p-5 rounded-[32px] flex justify-between items-center shadow-xl shadow-purple-100">
//           <p className="font-medium text-sm">12 May 9:00 AM</p>
//           <button className="flex items-center gap-1 bg-emerald-500 backdrop-blur-md px-4 py-2 rounded-full text-xs font-bold hover:bg-white/20 transition-colors">
//             View <ChevronRight size={14} />
//           </button>
//         </div>

//         {/* ESPECIALIDADES */}
//         <section className="flex flex-col gap-4">
//           <div className="flex justify-between items-end">
//             <h2 className="text-xl font-bold tracking-tight">Specialty</h2>
//             <button className="text-xs font-bold text-gray-400">See all</button>
//           </div>
          
//           <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
//             <SpecialtyCard label="GP" color="bg-[#E293DF]" icon={<Stethoscope size={24} />} />
//             <SpecialtyCard label="Orthopedist" color="bg-[#64A3D9]" icon={<Activity size={24} />} />
//             <SpecialtyCard label="Ophtal" color="bg-[#56C5A8]" icon={<Dna size={24} />} />
//           </div>
//         </section>

//         {/* PRÓXIMA CONSULTA */}
//         <section className="flex flex-col gap-4">
//           <div className="flex justify-between items-end">
//             <h2 className="text-xl font-bold tracking-tight">Upcoming</h2>
//             <button className="text-xs font-bold text-gray-400">See all</button>
//           </div>
//           <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
//             <div className="w-14 h-14 bg-gray-100 rounded-2xl flex items-center justify-center text-[#3F3347]">
//                <Activity size={28} />
//             </div>
//             <div className="flex flex-col flex-1">
//               <h4 className="font-bold text-sm">Dr. Ronald Richards</h4>
//               <p className="text-xs text-gray-400">Cardiologist • 10:00 AM</p>
//             </div>
//             <ChevronRight size={20} className="text-gray-300" />
//           </div>
//         </section>
//       </main>
//     </div>
//   );
// }

// // Componente auxiliar para as especialidades
// function SpecialtyCard({ label, color, icon }: { label: string, color: string, icon: any }) {
//   return (
//     <div className={`${color} min-w-[130px] h-[130px] rounded-[35px] p-5 flex flex-col justify-between text-white relative overflow-hidden shadow-sm`}>
//       <div className="bg-white/20 w-fit p-2 rounded-xl">
//         {icon}
//       </div>
//       <span className="font-bold text-sm z-10">{label}</span>
//       {/* Círculo decorativo de fundo */}
//       <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-white/10 rounded-full blur-xl" />
//     </div>
//   );
// }





// export default function MobileNav() {
//   const { user } = useSession();

//   const calendario = [
//     { day: "S", date: "8" }, { day: "M", date: "9" },
//     { day: "W", date: "10" }, { day: "T", date: "11" },
//     { day: "T", date: "12" }, { day: "F", date: "13" },
//   ];

//   const initials = user?.email ? user.email.slice(0, 2).toUpperCase() : "JJ";

//   return (
//     <div className={`${roboto.className} min-h-screen bg-slate-50 text-gray-900 pb-10`}>
      
//       {/* HEADER - Responsivo */}
//       <header className="w-full pt-8 md:pt-6 pb-6 px-6 max-w-7xl mx-auto flex justify-between items-center">
//         <div className="flex items-center gap-3 bg-white rounded-full p-1.5 pr-6 shadow-sm border border-gray-100">
//           <div className="w-10 h-10 flex shrink-0 justify-center items-center rounded-full bg-[#E8E1EF] text-gray-900 font-bold">
//             {initials}
//           </div>
//           <div className="flex flex-col overflow-hidden">
//             <h3 className="text-sm font-bold leading-tight truncate">{user?.name || "User Name"}</h3>
//             <p className="text-[10px] text-gray-400 font-medium truncate">{user?.email}</p>
//           </div>
//         </div>

//         <div className="flex items-center gap-2">
//           {/* Barra de busca visível no Desktop */}
//           <div className="hidden md:flex items-center bg-white rounded-full px-4 py-2 border border-gray-100 shadow-sm mr-2">
//             <Search size={18} className="text-gray-400" />
//             <input type="text" placeholder="Search..." className="bg-transparent border-none focus:ring-0 text-sm ml-2 w-40 lg:w-64" />
//           </div>
//           <button className="p-3 bg-white rounded-full shadow-sm text-gray-600 active:scale-95 transition-transform md:hidden">
//             <Search size={20} />
//           </button>
//           <button className="p-3 bg-white rounded-full shadow-sm text-gray-600 active:scale-95 transition-transform relative">
//             <BellDot size={20} />
//             <span className="absolute top-3 right-3 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
//           </button>
//         </div>
//       </header>

//       {/* CONTEÚDO PRINCIPAL - Grid System */}
//       <main className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
//         {/* COLUNA ESQUERDA (Desktop: 8 colunas) */}
//         <div className="lg:col-span-8 flex flex-col gap-8">
          
//           {/* SEÇÃO CALENDÁRIO */}
//           <section className="bg-white p-6 rounded-[32px] shadow-sm border border-gray-50">
//             <div className="flex justify-between items-center mb-6">
//               <h2 className="text-xl font-bold tracking-tight">Today 12 May</h2>
//               <Calendar size={20} className="text-gray-400" />
//             </div>

//             <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2 justify-between">
//               {calendario.map((item, i) => (
//                 <div 
//                   key={i} 
//                   className={`flex flex-col items-center flex-1 min-w-[55px] max-w-[80px] py-4 rounded-full border transition-all cursor-pointer ${item.date === "12" 
//                     ? "bg-emerald-500 border-none text-white shadow-lg shadow-emerald-100" 
//                     : "bg-slate-50 border-gray-100 text-gray-400 hover:bg-slate-100"}`}
//                 >
//                   <span className="text-[10px] font-medium opacity-60 mb-1">{item.day}</span>
//                   <span className="text-sm font-bold">{item.date}</span>
//                 </div>
//               ))}
//             </div>
//           </section>

//           {/* ESPECIALIDADES */}
//           <section className="flex flex-col gap-4">
//             <div className="flex justify-between items-end">
//               <h2 className="text-xl font-bold tracking-tight">Specialty</h2>
//               <button className="text-xs font-bold text-gray-400 hover:text-emerald-500">See all</button>
//             </div>
            
//             <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
//               <SpecialtyCard label="GP" color="bg-[#E293DF]" icon={<Stethoscope size={24} />} />
//               <SpecialtyCard label="Orthopedist" color="bg-[#64A3D9]" icon={<Activity size={24} />} />
//               <SpecialtyCard label="Ophtal" color="bg-[#56C5A8]" icon={<Dna size={24} />} />
//             </div>
//           </section>
//         </div>

//         {/* COLUNA DIREITA (Desktop: 4 colunas) */}
//         <div className="lg:col-span-4 flex flex-col gap-6">
          
//           {/* BANNER DE AGENDAMENTO */}
//           <section className="flex flex-col gap-4">
//             <h2 className="text-xl font-bold tracking-tight hidden lg:block">Schedule</h2>
//             <div className="bg-emerald-400 text-white p-6 rounded-[32px] flex flex-col gap-4 shadow-xl shadow-emerald-100">
//               <div className="flex justify-between items-center">
//                 <p className="font-bold text-lg">Next Appointment</p>
//                 <div className="bg-white/20 p-2 rounded-lg">
//                   <Calendar size={18} />
//                 </div>
//               </div>
//               <p className="font-medium text-sm opacity-90">12 May 9:00 AM - General Practitioner</p>
//               <button className="flex items-center justify-center gap-2 bg-white text-emerald-600 w-full py-3 rounded-2xl text-sm font-bold hover:bg-emerald-50 transition-colors">
//                 View Details <ChevronRight size={14} />
//               </button>
//             </div>
//           </section>

//           {/* PRÓXIMA CONSULTA / UPCOMING */}
//           <section className="flex flex-col gap-4">
//             <div className="flex justify-between items-end">
//               <h2 className="text-xl font-bold tracking-tight">Upcoming</h2>
//               <button className="text-xs font-bold text-gray-400 hover:text-emerald-500">See all</button>
//             </div>
            
//             <div className="flex flex-col gap-3">
//               {[1, 2].map((_, i) => (
//                 <div key={i} className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4 hover:border-emerald-200 transition-colors cursor-pointer group">
//                   <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center text-emerald-500 group-hover:bg-emerald-50">
//                      <Activity size={24} />
//                   </div>
//                   <div className="flex flex-col flex-1">
//                     <h4 className="font-bold text-sm">Dr. Ronald Richards</h4>
//                     <p className="text-xs text-gray-400">Cardiologist • 10:00 AM</p>
//                   </div>
//                   <ChevronRight size={18} className="text-gray-300 group-hover:text-emerald-500" />
//                 </div>
//               ))}
//             </div>
//           </section>

//         </div>
//       </main>
//     </div>
//   );
// }

// function SpecialtyCard({ label, color, icon }: { label: string, color: string, icon: any }) {
//   return (
//     <div className={`${color} h-[130px] rounded-[30px] p-5 flex flex-col justify-between text-white relative overflow-hidden shadow-sm hover:scale-[1.02] transition-transform cursor-pointer`}>
//       <div className="bg-white/20 w-fit p-2 rounded-xl">
//         {icon}
//       </div>
//       <span className="font-bold text-sm z-10">{label}</span>
//       <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-white/10 rounded-full blur-xl" />
//     </div>
//   );
// }

"use client";

import { Roboto } from "next/font/google";
import { useSession } from "@/shared/hooks/useSession";
import {
  BellDot,
  ChevronRight,
  Calendar,
  Search,
  Stethoscope,
  Activity,
  Dna,
} from "lucide-react";

const roboto = Roboto({ subsets: ["latin"], weight: ["400", "500", "700"] });

export default function MobileNav() {
  const { user } = useSession();

  const calendario = [
    { day: "S", date: "8" },
    { day: "M", date: "9" },
    { day: "W", date: "10" },
    { day: "T", date: "11" },
    { day: "T", date: "12" },
    { day: "F", date: "13" },
  ];

  const initials = user?.email
    ? user.email.slice(0, 2).toUpperCase()
    : "JJ";

  return (
    <div className={`${roboto.className} min-h-screen bg-slate-50 text-gray-900 pb-10`}>

      {/* HEADER (GLOBAL) */}
      <header className="w-full pt-8 pb-6 px-6 max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center gap-3 bg-white rounded-full p-1.5 pr-6 shadow-sm border border-gray-100">
          <div className="w-10 h-10 flex justify-center items-center rounded-full bg-[#E8E1EF] font-bold">
            {initials}
          </div>

          <div className="flex flex-col overflow-hidden">
            <h3 className="text-sm font-bold truncate">
              {user?.name || "User Name"}
            </h3>
            <p className="text-[10px] text-gray-400 truncate">
              {user?.email}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Desktop search */}
          <div className="hidden md:flex items-center bg-white rounded-full px-4 py-2 border border-gray-100 shadow-sm">
            <Search size={18} className="text-gray-400" />
            <input
              placeholder="Search..."
              className="bg-transparent ml-2 text-sm outline-none"
            />
          </div>

          {/* Mobile search */}
          <button className="md:hidden p-3 bg-white rounded-full shadow-sm active:scale-95 transition">
            <Search size={20} />
          </button>

          <button className="p-3 bg-white rounded-full shadow-sm relative active:scale-95 transition">
            <BellDot size={20} />
            <span className="absolute top-3 right-3 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
          </button>
        </div>
      </header>

      {/* ================= MOBILE ================= */}
      <main className="md:hidden flex flex-col gap-8 px-6">

        {/* CALENDÁRIO */}
        <section className="flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold">Today 12 May</h2>
            <Calendar size={20} className="text-gray-400" />
          </div>

          <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
            {calendario.map((item, i) => (
              <div
                key={i}
                className={`flex flex-col items-center min-w-[55px] py-4 rounded-full ${
                  item.date === "12"
                    ? "bg-emerald-500 text-white shadow-lg"
                    : "bg-slate-200 text-gray-400"
                }`}
              >
                <span className="text-[10px]">{item.day}</span>
                <span className="font-bold">{item.date}</span>
              </div>
            ))}
          </div>
        </section>

        {/* BANNER */}
        <div className="bg-emerald-400 text-white p-5 rounded-[32px] flex justify-between items-center">
          <p className="text-sm">12 May 9:00 AM</p>
          <button className="flex items-center gap-1 bg-emerald-500 px-4 py-2 rounded-full text-xs font-bold">
            View <ChevronRight size={14} />
          </button>
        </div>

        {/* ESPECIALIDADES */}
        <section>
          <div className="flex justify-between mb-3">
            <h2 className="text-xl font-bold">Specialty</h2>
            <span className="text-xs text-gray-400">See all</span>
          </div>

          <div className="flex gap-4 overflow-x-auto">
            <SpecialtyCard label="GP" color="bg-[#E293DF]" icon={<Stethoscope />} />
            <SpecialtyCard label="Ortho" color="bg-[#64A3D9]" icon={<Activity />} />
            <SpecialtyCard label="Ophtal" color="bg-[#56C5A8]" icon={<Dna />} />
          </div>
        </section>

        {/* UPCOMING */}
        <section>
          <h2 className="text-xl font-bold mb-3">Upcoming</h2>
          <div className="bg-white p-5 rounded-2xl flex items-center gap-4">
            <div className="w-14 h-14 bg-gray-100 rounded-2xl flex items-center justify-center">
              <Activity />
            </div>
            <div className="flex-1">
              <h4 className="font-bold text-sm">Dr. Ronald Richards</h4>
              <p className="text-xs text-gray-400">10:00 AM</p>
            </div>
            <ChevronRight />
          </div>
        </section>
      </main>

      {/* ================= DESKTOP ================= */}
      <main className="hidden md:grid max-w-7xl mx-auto px-6 grid-cols-12 gap-8">

        {/* LEFT */}
        <div className="col-span-8 flex flex-col gap-8">

          {/* CALENDÁRIO */}
          <section className="bg-white p-6 rounded-[32px] shadow-sm">
            <div className="flex justify-between mb-6">
              <h2 className="text-xl font-bold">Today 12 May</h2>
              <Calendar />
            </div>

            <div className="flex gap-3">
              {calendario.map((item, i) => (
                <div
                  key={i}
                  className={`flex-1 text-center py-4 rounded-full ${
                    item.date === "12"
                      ? "bg-emerald-500 text-white"
                      : "bg-slate-100 text-gray-400"
                  }`}
                >
                  <div className="text-xs">{item.day}</div>
                  <div className="font-bold">{item.date}</div>
                </div>
              ))}
            </div>
          </section>

          {/* ESPECIALIDADES */}
          <section className="grid grid-cols-3 gap-4">
            <SpecialtyCard label="GP" color="bg-[#E293DF]" icon={<Stethoscope />} />
            <SpecialtyCard label="Orthopedist" color="bg-[#64A3D9]" icon={<Activity />} />
            <SpecialtyCard label="Ophtal" color="bg-[#56C5A8]" icon={<Dna />} />
          </section>
        </div>

        {/* RIGHT */}
        <div className="col-span-4 flex flex-col gap-6">

          {/* CARD */}
          <div className="bg-emerald-400 text-white p-6 rounded-[32px]">
            <p className="font-bold mb-2">Next Appointment</p>
            <p className="text-sm">12 May 9:00 AM</p>
          </div>

          {/* LISTA */}
          {[1, 2].map((_, i) => (
            <div key={i} className="bg-white p-4 rounded-2xl flex items-center gap-4">
              <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center">
                <Activity />
              </div>
              <div className="flex-1">
                <p className="font-bold text-sm">Dr. Ronald Richards</p>
                <p className="text-xs text-gray-400">10:00 AM</p>
              </div>
              <ChevronRight />
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

// COMPONENTE
function SpecialtyCard({ label, color, icon }: any) {
  return (
    <div className={`${color} min-w-[120px] h-[120px] rounded-3xl p-4 text-white flex flex-col justify-between`}>
      <div>{icon}</div>
      <span className="font-bold text-sm">{label}</span>
    </div>
  );
}