
"use client";

import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export interface Testimonial {
  quote: string;
  name: string;
  countryCode: string;
  stars: number;
  highlightPhrases: string[];
  photo?: string;
  id?: string | number;
}

interface TestimonialsProps {
  testimonials: Testimonial[];
}

function highlightText(quote: string, highlights: string[]): React.ReactNode[] {
  if (!highlights.length) return [quote];

  const parts: React.ReactNode[] = [];
  let remaining = quote;

  while (remaining) {
    let closestIndex = -1;
    let closestPhrase = "";

    highlights.forEach((phrase) => {
      const idx = remaining.toLowerCase().indexOf(phrase.toLowerCase());
      if (idx !== -1 && (closestIndex === -1 || idx < closestIndex)) {
        closestIndex = idx;
        closestPhrase = remaining.substr(idx, phrase.length);
      }
    });

    if (closestIndex === -1) {
      parts.push(remaining);
      break;
    }

    if (closestIndex > 0) {
      parts.push(remaining.slice(0, closestIndex));
    }

    parts.push(
      <mark key={parts.length} className="bg-emerald-100 text-emerald-700 font-semibold rounded px-0.5">
        {closestPhrase}
      </mark>
    );

    remaining = remaining.slice(closestIndex + closestPhrase.length);
  }

  return parts;
}

export default function TestimonialsSection({ testimonials }: TestimonialsProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    // anima o heading
    if (headingRef.current) {
      gsap.from(headingRef.current, {
        opacity: 0,
        y: 40,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: headingRef.current,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });
    }

    // anima os cards com stagger
    const validCards = cardsRef.current.filter(Boolean);
    if (validCards.length === 0) return;

    gsap.from(validCards, {
      opacity: 0,
      y: 60,
      duration: 0.6,
      ease: "power3.out",
      stagger: 0.15,
      scrollTrigger: {
        trigger: validCards[0],
        start: "top 90%",
        toggleActions: "play none none reverse",
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-linear-to-br from-emerald-50 to-white py-16 px-4 md:py-24 md:px-20"
    >
      {/* Heading */}
      <div ref={headingRef} className="max-w-6xl mx-auto text-center mb-12 md:mb-16">
      
        <h2 className="text-3xl md:text-5xl text-slate-800 font-extrabold tracking-tight mb-4 leading-tight">
          O que dizem os nossos{" "}
          <span className="text-emerald-600">pacientes e médicos</span>
        </h2>
        <p className="text-gray-500 max-w-2xl mx-auto text-sm md:text-lg">
          O Hospital Geral de Luanda transformou a experiência de agendamento.
          Veja o que a nossa comunidade tem a dizer.
        </p>
      </div>

      {/* Cards */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {testimonials.map(({ quote, name, countryCode, stars, highlightPhrases, id }, i) => (
          <article
            key={id ?? i}
            ref={(el) => { cardsRef.current[i] = el; }}
            className="
              flex flex-col justify-between
              bg-white rounded-3xl p-6 md:p-8
              shadow-md hover:shadow-xl
              border border-gray-100
              transition-shadow duration-300
            "
          >
        

            {/* Texto do depoimento */}
            <p className="text-gray-600 text-sm md:text-base leading-relaxed flex-1 mb-6">
              {highlightText(quote, highlightPhrases)}
            </p>

            {/* Footer */}
            <footer className="flex items-center justify-between">
              {/* Avatar + Nome */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 font-bold text-sm shrink-0">
                  {name.charAt(0)}
                </div>
                <div className="flex flex-col">
                  <span className="text-slate-700 font-semibold text-sm">{name}</span>
                  <span className="text-gray-400 text-xs uppercase tracking-wide">{countryCode}</span>
                </div>
              </div>

              {/* Estrelas */}
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, idx) => (
                  <svg
                    key={idx}
                    xmlns="http://www.w3.org/2000/svg"
                    fill={idx < stars ? "#10b981" : "none"}
                    stroke="#10b981"
                    strokeWidth="1.5"
                    viewBox="0 0 24 24"
                    className="w-4 h-4"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.955a1 1 0 00.95.69h4.167c.969 0 1.371 1.24.588 1.81l-3.376 2.455a1 1 0 00-.364 1.118l1.286 3.955c.3.921-.755 1.688-1.54 1.118l-3.376-2.455a1 1 0 00-1.175 0l-3.376 2.455c-.784.57-1.838-.197-1.539-1.118l1.286-3.955a1 1 0 00-.364-1.118L2.018 9.382c-.783-.57-.38-1.81.588-1.81h4.167a1 1 0 00.95-.69l1.286-3.955z"
                    />
                  </svg>
                ))}
              </div>
            </footer>
          </article>
        ))}
      </div>
    </section>
  );
}