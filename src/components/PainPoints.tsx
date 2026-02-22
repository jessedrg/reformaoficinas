"use client";

import AnimatedSection from "./AnimatedSection";

const pains = [
  {
    number: "01",
    title: "Rotación de talento",
    stat: "33%",
    statLabel: "de candidatos rechaza ofertas por el espacio",
    description:
      "Los candidatos juzgan tu empresa por el espacio de trabajo. Una oficina anticuada comunica una cultura anticuada.",
  },
  {
    number: "02",
    title: "Reuniones perdidas",
    stat: "70%",
    statLabel: "de clientes decide en los primeros 30 segundos",
    description:
      "Sin salas adecuadas, los clientes se llevan una impresión equivocada. Tu espacio es tu primera presentación comercial.",
  },
  {
    number: "03",
    title: "Productividad hundida",
    stat: "–20%",
    statLabel: "de rendimiento por un mal diseño espacial",
    description:
      "El diseño del espacio afecta directamente al rendimiento del equipo. Ruido, iluminación y distribución marcan la diferencia.",
  },
];

export default function PainPoints() {
  return (
    <section className="relative bg-charcoal py-32 lg:py-44" aria-labelledby="pain-heading">
      {/* Subtle gradient accent */}
      <div className="pointer-events-none absolute right-0 top-0 h-full w-1/3 bg-gradient-to-l from-gold/[0.02] to-transparent" />

      <div className="relative mx-auto max-w-[1400px] px-6 lg:px-10">
        {/* Header — asymmetric layout */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5">
            <AnimatedSection>
              <div className="mb-5 flex items-center gap-4">
                <div className="h-px w-10 bg-gold" />
                <span className="label-caps text-gold">El problema</span>
              </div>
              <h2 id="pain-heading" className="editorial-heading text-[clamp(2.2rem,5vw,4rem)] font-medium text-offwhite">
                ¿Cuánto te cuesta una oficina que <em className="italic text-gold">no funciona</em>?
              </h2>
            </AnimatedSection>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <AnimatedSection delay={0.2}>
              <p className="text-[0.95rem] font-light leading-[1.9] text-muted-light">
                La mayoría de las empresas subestiman el impacto de su espacio de trabajo en tres áreas críticas del negocio. Los datos son claros.
              </p>
            </AnimatedSection>
          </div>
        </div>

        {/* Cards */}
        <div className="mt-20 grid gap-5 md:grid-cols-3">
          {pains.map((pain, i) => (
            <AnimatedSection key={pain.number} delay={0.15 + i * 0.12}>
              <div className="card-hover group relative flex h-full flex-col overflow-hidden border border-border/20 bg-charcoal-light">
                {/* Shimmer on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-gold/0 to-gold/0 transition-all duration-700 group-hover:from-gold/[0.03] group-hover:to-transparent" />

                <div className="relative flex flex-1 flex-col p-8 lg:p-10">
                  {/* Number + Title */}
                  <div className="flex items-start justify-between">
                    <span className="label-caps text-gold/30 transition-colors duration-500 group-hover:text-gold/60" style={{ fontSize: "0.6rem" }}>
                      {pain.number}
                    </span>
                  </div>

                  {/* Big stat */}
                  <div className="mt-6 mb-2">
                    <span className="editorial-heading text-[3.5rem] font-medium leading-none text-gold">
                      {pain.stat}
                    </span>
                  </div>
                  <p className="text-[0.8rem] font-medium leading-relaxed text-offwhite/70">
                    {pain.statLabel}
                  </p>

                  {/* Divider */}
                  <div className="my-6 h-px w-8 bg-border transition-all duration-700 group-hover:w-16 group-hover:bg-gold/40" />

                  {/* Title + Description */}
                  <h3 className="editorial-heading text-xl font-medium text-offwhite">
                    {pain.title}
                  </h3>
                  <p className="mt-3 flex-1 text-[0.85rem] font-light leading-[1.8] text-muted-light">
                    {pain.description}
                  </p>
                </div>

                {/* Bottom accent line */}
                <div className="h-px w-0 bg-gold transition-all duration-700 group-hover:w-full" />
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
