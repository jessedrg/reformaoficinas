"use client";

import AnimatedSection from "./AnimatedSection";

const stats = [
  { value: "47", label: "proyectos completados", suffix: "" },
  { value: "+120K", label: "m² reformados", suffix: "" },
  { value: "4.9", label: "valoración media", suffix: "/5" },
  { value: "8", label: "semanas de media", suffix: "sem" },
];

export default function SocialProof() {
  return (
    <section className="relative border-y border-border/20 bg-charcoal-light" aria-label="Cifras clave">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <AnimatedSection key={i} delay={i * 0.1}>
              <div className={`group flex flex-col items-center justify-center py-10 lg:py-14 transition-colors duration-500 hover:bg-charcoal-lighter/30 ${
                i < stats.length - 1 ? "lg:border-r lg:border-border/20" : ""
              } ${i < 2 ? "border-b border-border/20 lg:border-b-0" : ""}`}>
                <div className="flex items-baseline gap-1">
                  <span className="editorial-heading text-[clamp(2rem,4vw,3.2rem)] font-medium text-gold transition-all duration-500 group-hover:text-gold-light">
                    {stat.value}
                  </span>
                  {stat.suffix && (
                    <span className="text-sm font-light text-gold/50">{stat.suffix}</span>
                  )}
                </div>
                <span className="mt-2 text-[0.7rem] font-light tracking-wider uppercase text-muted-light">
                  {stat.label}
                </span>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
