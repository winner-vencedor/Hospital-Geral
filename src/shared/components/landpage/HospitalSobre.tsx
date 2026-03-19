// export const HospitalSobre = () => {
//   return (
//     <div className="flex flex-col gap-10">
//       {/* Texto sobre o hospital */}
//       <div className="space-y-6">
//         <h2 className="text-3xl md:text-4xl font-bold text-slate-100">
//           Hospital Geral de <span className="text-emerald-400">Luanda</span>
//         </h2>

//         <p className="text-gray-100 text-lg leading-relaxed">
//           O Hospital Geral de Luanda é uma instituição pública de referência,
//           comprometida com a promoção da saúde e atendimento humanizado da
//           população, atuando dentro do sistema nacional de saúde.
//         </p>

//         <p className="text-gray-100 leading-relaxed">
//           Com profissionais qualificados e foco na melhoria contínua, o hospital
//           preza pela ética, segurança e dignidade no cuidado de cada paciente.
//         </p>
//       </div>

//       <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
//         {/* Missão */}
//         <div className="rounded-2xl h-44 bg-emerald-500 p-6 shadow-md hover:scale-105 transition-transform duration-300 cursor-pointer flex flex-col justify-center">
//           <p className="font-semibold text-white text-lg mb-2">Missão</p>
//           <p className="text-white text-sm leading-relaxed">
//             Prestar cuidados de saúde com excelência e humanidade.
//           </p>
//         </div>

//         {/* Visão */}
//         <div className="rounded-2xl h-44 bg-white p-6 shadow-md hover:scale-105 transition-transform duration-300 cursor-pointer flex flex-col justify-center">
//           <p className="font-semibold text-slate-900 text-lg mb-2">Visão</p>
//           <p className="text-slate-600 text-sm leading-relaxed">
//             Ser referência nacional em atendimento hospitalar público.
//           </p>
//         </div>

//         <div className="rounded-2xl h-44 bg-white p-6 shadow-md hover:scale-105 transition-transform duration-300 cursor-pointer flex flex-col justify-center">
//           <p className="font-semibold text-slate-900 text-lg mb-2">Valores</p>
//           <p className="text-slate-600 text-sm leading-relaxed">
//             Ética, respeito e responsabilidade social.
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };
"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const HospitalSobre = () => {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // anima o título
      if (headingRef.current) {
        gsap.from(headingRef.current, {
          opacity: 0,
          x: 40,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: headingRef.current,
            start: "top 95%",
            toggleActions: "play none none none",
          },
        });
      }

      // anima os parágrafos
      if (textRef.current) {
        gsap.from(textRef.current.children, {
          opacity: 0,
          y: 20,
          duration: 0.6,
          stagger: 0.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: textRef.current,
            start: "top 95%",
            toggleActions: "play none none none",
          },
        });
      }

      // anima os cards
      const validCards = cardsRef.current.filter(Boolean);
      if (validCards.length) {
        gsap.from(validCards, {
          opacity: 0,
          y: 40,
          duration: 0.5,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: validCards[0],
            start: "top 95%",
            toggleActions: "play none none none",
          },
        });
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="flex flex-col gap-10">
      {/* Texto sobre o hospital */}
      <div className="space-y-6">
        <h2
          ref={headingRef}
          className="text-3xl md:text-4xl font-bold text-slate-100"
        >
          Hospital Geral de <span className="text-emerald-400">Luanda</span>
        </h2>

        <div ref={textRef} className="space-y-4">
          <p className="text-gray-100 text-lg leading-relaxed">
            O Hospital Geral de Luanda é uma instituição pública de referência,
            comprometida com a promoção da saúde e atendimento humanizado da
            população, atuando dentro do sistema nacional de saúde.
          </p>

          <p className="text-gray-100 leading-relaxed">
            Com profissionais qualificados e foco na melhoria contínua, o hospital
            preza pela ética, segurança e dignidade no cuidado de cada paciente.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
        {/* Missão */}
        <div
          ref={(el) => { cardsRef.current[0] = el; }}
          className="rounded-2xl h-44 bg-emerald-500 p-6 shadow-md hover:scale-105 transition-transform duration-300 cursor-pointer flex flex-col justify-center"
        >
          <p className="font-semibold text-white text-lg mb-2">Missão</p>
          <p className="text-white text-sm leading-relaxed">
            Prestar cuidados de saúde com excelência e humanidade.
          </p>
        </div>

        {/* Visão */}
        <div
          ref={(el) => { cardsRef.current[1] = el; }}
          className="rounded-2xl h-44 bg-white p-6 shadow-md hover:scale-105 transition-transform duration-300 cursor-pointer flex flex-col justify-center"
        >
          <p className="font-semibold text-slate-900 text-lg mb-2">Visão</p>
          <p className="text-slate-600 text-sm leading-relaxed">
            Ser referência nacional em atendimento hospitalar público.
          </p>
        </div>

        {/* Valores */}
        <div
          ref={(el) => { cardsRef.current[2] = el; }}
          className="rounded-2xl h-44 bg-white p-6 shadow-md hover:scale-105 transition-transform duration-300 cursor-pointer flex flex-col justify-center"
        >
          <p className="font-semibold text-slate-900 text-lg mb-2">Valores</p>
          <p className="text-slate-600 text-sm leading-relaxed">
            Ética, respeito e responsabilidade social.
          </p>
        </div>
      </div>
    </div>
  );
};