"use client";

import AnimatedSection from "./AnimatedSection";
import { Star } from "lucide-react";

const testimonials = [
  {
    quote:
      "FORMA Studio transformó nuestra sede en un espacio que nuestros clientes recuerdan. El proceso fue impecable y el resultado superó nuestras expectativas.",
    name: "María García Fernández",
    role: "Directora de Operaciones",
    company: "Meridian Capital Partners",
    initials: "MG",
    stars: 5,
  },
  {
    quote:
      "Cumplieron plazos, presupuesto y calidad. Algo que no habíamos experimentado con otros proveedores. Nuestro equipo no quiere irse de la oficina.",
    name: "Carlos Ruiz Martínez",
    role: "CTO",
    company: "NovaTech Solutions",
    initials: "CR",
    stars: 5,
  },
  {
    quote:
      "La gestión integral nos ahorró meses de coordinación. Un solo interlocutor para todo: diseño, obra, mobiliario y permisos. Exactamente lo que necesitábamos.",
    name: "Ana López Sánchez",
    role: "COO",
    company: "Bufete Iberia Legal",
    initials: "AL",
    stars: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="testimonios" className="relative bg-charcoal-light py-32 lg:py-44" aria-labelledby="testimonials-heading">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <AnimatedSection>
          <div className="mb-5 flex items-center gap-4">
            <div className="h-px w-10 bg-gold" />
            <span className="label-caps text-gold">Testimonios</span>
          </div>
          <h2 id="testimonials-heading" className="editorial-heading text-[clamp(2.2rem,5vw,4rem)] font-medium text-offwhite">
            Lo que dicen nuestros <em className="italic text-gold">clientes</em>
          </h2>
        </AnimatedSection>

        <div className="mt-20 grid gap-5 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <AnimatedSection key={t.name} delay={0.15 + i * 0.12}>
              <div className="card-hover group relative flex h-full flex-col overflow-hidden border border-border/15 bg-charcoal">
                {/* Top gold line */}
                <div className="h-px w-0 bg-gold transition-all duration-700 group-hover:w-full" />

                <div className="flex flex-1 flex-col p-8 lg:p-10">
                  {/* Stars */}
                  <div className="flex gap-1">
                    {Array.from({ length: t.stars }).map((_, j) => (
                      <Star key={j} size={12} className="fill-gold/80 text-gold/80" />
                    ))}
                  </div>

                  {/* Large quote mark */}
                  <div className="mt-6 mb-4 editorial-heading text-[3.5rem] leading-none text-gold/15">
                    &ldquo;
                  </div>

                  {/* Quote */}
                  <blockquote className="flex-1 text-[0.92rem] font-light leading-[1.85] text-offwhite/70">
                    {t.quote}
                  </blockquote>

                  {/* Author */}
                  <div className="mt-8 flex items-center gap-4 border-t border-border/15 pt-6">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-gold/20 bg-gold/5">
                      <span className="text-[0.65rem] font-medium tracking-wider text-gold">{t.initials}</span>
                    </div>
                    <div>
                      <p className="text-[0.82rem] font-medium text-offwhite">{t.name}</p>
                      <p className="mt-0.5 text-[0.7rem] font-light text-muted">{t.role}</p>
                      <p className="text-[0.7rem] font-light text-gold/70">{t.company}</p>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
