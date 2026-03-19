
"use client";

import { EasySteapsInf } from "@/shared/components/array";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/components/ui/card";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function Steaps() {
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardsRef.current,
        { opacity: 0, y: 50, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.15,
          scrollTrigger: {
            trigger: "#steaps",
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="steaps"
      className="bg-slate-50 w-full py-16 px-4 md:px-10 lg:px-20 flex flex-col gap-12"
    >
      {/* Título da Seção */}
      <div className="text-center max-w-3xl mx-auto">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-800">
          4 Passos para o seu Cuidado
        </h1>
        <p className="mt-2 text-gray-600 text-sm md:text-base">
          Acompanhe os passos essenciais para garantir um atendimento seguro, humano e eficiente no Hospital Geral de Luanda.
        </p>
      </div>

      {/* Grid de Cards */}
      <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {EasySteapsInf.map((item, index) => (
          <Card
            key={index}
            ref={(el) => {
              if (el) cardsRef.current[index] = el; // adiciona a ref
            }}
            className="bg-white border border-gray-200 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer flex flex-col items-center text-center p-3 md:p-6 h-70 md:h-75"
          >
            <CardHeader className="flex flex-col items-center gap-2">
              {/* Ícone */}
              <div className="w-16 h-16 md:w-20 md:h-20 flex items-center justify-center rounded-full bg-emerald-100 shrink-0">
                <Image
                  src={item.Iconl}
                  alt={item.title}
                  width={48}
                  height={48}
                  className="object-contain"
                />
              </div>

              {/* Título */}
              <CardTitle className="text-gray-800 text-base md:text-lg font-semibold">
                {item.title}
              </CardTitle>
            </CardHeader>

            {/* Descrição */}
            <CardContent className="text-gray-600 text-xs md:text-sm mt-2 overflow-hidden">
              <p className="leading-relaxed line-clamp-4">{item.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
