
"use client";
import * as React from "react";
import { services } from "../array";
import { Card, CardContent } from "../ui/card";
import { Activity } from "lucide-react";
import PartnersGeral from "../../components/landpage/PartnersSection"
import { Button } from "../ui/button";
import Link from "next/link";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../ui/carousel";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function HeroServices() {
  const [api, setApi] = React.useState<any>();
  const [current, setCurrent] = React.useState(0);
  const [visibleCount, setVisibleCount] = React.useState(1);
  const sectionRef = React.useRef<HTMLElement | null>(null);

  // calculate how many cards should be visible based on window width
  React.useEffect(() => {
    const updateVisible = () => {
      if (window.innerWidth >= 1024) setVisibleCount(3);
      else if (window.innerWidth >= 768) setVisibleCount(2);
      else setVisibleCount(1);
    };

    updateVisible();
    window.addEventListener("resize", updateVisible);
    return () => window.removeEventListener("resize", updateVisible);
  }, []);

  React.useEffect(() => {
    if (!api) return;
    setCurrent(api.selectedScrollSnap());
    api.on("select", () => setCurrent(api.selectedScrollSnap()));
  }, [api]);


  React.useEffect(() => {
    if (!sectionRef.current) return;
    gsap.from(sectionRef.current, {
      opacity: 0,
      y: 50,
      duration: 1,
      ease: "power2.out",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
      },
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      id="servicos"
      className="bg-slate-50 w-full py-16 md:py-24 flex flex-col items-center justify-center gap-10 overflow-hidden"
    >
       <PartnersGeral/>


      <div className="w-full max-w-5xl flex flex-col gap-3 items-center justify-center px-4 text-center">
        <div className="flex gap-3 items-center">
          <Activity className="w-8 h-8 md:w-10 md:h-10 text-emerald-800" />
          <h1 className="font-bold text-2xl md:text-4xl text-emerald-800">
            Serviços
          </h1>
        </div>
        <h2 className="font-bold text-3xl md:text-4xl text-gray-800">
          Solução Médica Completa
        </h2>
      </div>

    
      <div className="w-full max-w-6xl px-4 md:px-12 relative">
        <Carousel
          setApi={setApi}
          opts={{ align: "start", loop: true }}
          className="w-full"
        >
          <CarouselContent className="-ml-6 md:-ml-10">
            {services.map((service, index) => {
              // determina o índice do card central usando o estado de visíveis
              const centerIndex = (current + Math.floor(visibleCount / 2)) % services.length;
              const isActive = index === centerIndex;

              return (
                <CarouselItem
                  key={index}
                  className="pl-6 md:pl-10 basis-auto md:basis-1/2 lg:basis-1/3 transition-all duration-500"
                >
                  <div className="py-3 md:py-4">
                    <Card
                      className={`border-none rounded-2xl md:rounded-3xl shadow-lg flex flex-col justify-center items-center text-center w-37.5 h-37.5 md:w-full md:h-87.5
                        transition-all duration-500
                        ${isActive ? "bg-emerald-300 text-white" : "bg-slate-200 text-slate-600 opacity-80"}
                      `}
                    >
                      <CardContent className="flex flex-col items-start p-3 md:p-6 gap-2 md:gap-6">
                        <div
                          className={`p-2 md:p-4 rounded-xl transition-colors ${
                            isActive ? "bg-white/20" : "bg-emerald-100"
                          }`}
                        >
                          <service.Icon
                            className={`w-5 h-5 md:w-8 md:h-8 ${
                              isActive ? "text-white" : "text-emerald-800"
                            }`}
                          />
                        </div>

                        <div className="space-y-1 md:space-y-2">
                          <h3 className="font-bold text-xs md:text-xl line-clamp-1 leading-tight">
                            {service.title}
                          </h3>
                          <p className="text-[9px] md:text-sm leading-tight md:leading-relaxed opacity-90 line-clamp-2 md:line-clamp-none">
                            {service.description}
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              );
            })}
          </CarouselContent>

          <CarouselPrevious className="absolute top-1/2 left-4 z-10 hidden md:flex -translate-y-1/2 h-12 w-12 border-emerald-500 text-emerald-600 hover:bg-emerald-500 hover:text-white" />
          <CarouselNext className="absolute top-1/2 right-4 z-10 hidden md:flex -translate-y-1/2 h-12 w-12 border-emerald-500 text-emerald-600 hover:bg-emerald-500 hover:text-white" />
        </Carousel>
      </div>
    </section>
  );
}




