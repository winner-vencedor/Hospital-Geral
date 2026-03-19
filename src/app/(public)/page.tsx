
"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/shared/components/ui/button";
import  TestimonialsSection  from "@/shared/components/landpage/TestimonialsComponent";
import { testimonials } from "@/shared/components/array";
import { CalendarDays } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HeroServices } from "@/shared/components/landpage/Carrosel";
import { Steaps } from "@/shared/components/landpage/EasySteaps";
import { HospitalStats } from "@/shared/components/landpage/HospitalStats";
import { HospitalSobre } from "@/shared/components/landpage/HospitalSobre";

gsap.registerPlugin(ScrollTrigger);

export default function LandingPage() {
  const containerRef = useRef<HTMLElement>(null);
  const sectionsRef = useRef<HTMLElement[]>([]);

  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      const heroTl = gsap.timeline();

      heroTl
        .from("#home h1", {
          opacity: 0,
          y: 30,
          duration: 0.9,
          ease: "power2.out",
        })
        .from(
          "#home p",
          { opacity: 0, y: 25, duration: 0.9, ease: "power2.out" },
          "-=0.5",
        )
        .from(
          "#home .hero-buttons",
          { opacity: 0, y: 20, duration: 0.8, ease: "power2.out" },
          "-=0.5",
        )
        .from(
          "#home img",
          { opacity: 0, scale: 0.97, duration: 1.2, ease: "power2.out" },
          "-=0.8",
        );

      sectionsRef.current.forEach((section) => {
        if (!section) return;

        gsap.fromTo(
          section,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: section,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          },
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <main
      ref={containerRef}
      className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased selection:bg-emerald-300 overflow-x-hidden"
    >
      <section
        ref={(el) => {
          if (el) sectionsRef.current.push(el);
        }}
        id="home"
        className="relative flex items-center justify-center min-h-[90vh] bg-slate-50"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="flex flex-col gap-6 md:gap-8 text-center lg:text-left">
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
                Para todos <span className="text-emerald-700">Saúde</span>,
                <br />
                confiança e cuidado{" "}
                <span className="text-emerald-800/80">humano em 1º lugar</span>
              </h1>
              <p className="text-base md:text-lg text-slate-600 leading-relaxed max-w-xl mx-auto lg:mx-0">
                No Hospital Geral de Luanda, unimos tecnologia moderna,
                profissionais qualificados e atendimento humanizado para
                oferecer cuidados de saúde completos, seguros e acessíveis.
              </p>
              <div className="hero-buttons flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link href="/login">
                  <Button className="rounded-full px-8 py-6 bg-emerald-800 text-white hover:bg-emerald-700 text-lg transition-all">
                    <CalendarDays className="w-5 h-5 mr-2" />
                    Agendar Agora
                  </Button>
                </Link>
                <Link href="/#sobre">
                  <Button
                    variant="outline"
                    className="rounded-full px-8 py-6 border-emerald-800 text-emerald-800 hover:bg-emerald-50 text-lg transition-all"
                  >
                    Saber Mais
                  </Button>
                </Link>
              </div>
              <div className="pt-4 flex justify-center lg:justify-start">
                <HospitalStats />
              </div>
            </div>

            <div className="relative  justify-center items-center hidden lg:flex" >
              <div className="absolute w-72 h-72 md:w-96 md:h-96 bg-emerald-100 rounded-full blur-3xl opacity-60 -z-10" />
              <Image
                src="/Icons/Doctors-bro.png"
                width={600}
                height={600}
                alt="Médicos Profissionais"
                className="w-full max-w-md drop-shadow-2xl object-contain"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <section
        ref={(el) => {
          if (el) sectionsRef.current.push(el);
        }}
      >
        <HeroServices />
      </section>

      <section
        ref={(el) => {
          if (el) sectionsRef.current.push(el);
        }}
      >
        <Steaps />
      </section>

      <section
        ref={(el) => {
          if (el) sectionsRef.current.push(el);
        }}
        id="sobre"
        className="w-full min-h-screen  bg-emerald-800 pt-20 pb-15 lg:pb-0"
      >
        <div className=" max-w-7xl mx-auto  px-6 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div className="relative w-full h-100 md:h-125">
            <Image
              src="/Icons/Doctor.jpg"
              alt="Equipe médica"
              fill
              className="object-cover rounded-2xl"
              priority
            />
          </div>
          <HospitalSobre />
        </div>
      </section>
      <TestimonialsSection testimonials={testimonials} />;
    </main>
  );
}
