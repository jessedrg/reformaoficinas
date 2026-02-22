"use client";

import AnimatedSection from "./AnimatedSection";

const steps = [
  {
    number: "01",
    title: "Visita y diagnóstico",
    badge: "gratuito",
    description: "Analizamos tu espacio actual, entendemos tus necesidades y definimos objetivos concretos.",
  },
  {
    number: "02",
    title: "Proyecto y propuesta",
    badge: null,
    description: "Diseño detallado, planimetría, renders 3D y presupuesto cerrado sin letra pequeña.",
  },
  {
    number: "03",
    title: "Planificación y permisos",
    badge: null,
    description: "Gestionamos toda la documentación técnica, licencias y permisos necesarios.",
  },
  {
    number: "04",
    title: "Ejecución con PM dedicado",
    badge: null,
    description: "Un interlocutor único que supervisa cada fase y te mantiene informado en tiempo real.",
  },
  {
    number: "05",
    title: "Control de calidad",
    badge: null,
    description: "Inspección exhaustiva antes de la entrega. No aceptamos el \"casi está\".",
  },
  {
    number: "06",
    title: "Garantía post-obra",
    badge: "2 años",
    description: "Seguimos contigo después de la entrega. Cualquier incidencia, resuelta sin coste adicional.",
  },
];

export default function Process() {
  return (
    <section id="proceso" className="relative bg-charcoal-light py-32 lg:py-44" aria-labelledby="process-heading">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        {/* Header */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <AnimatedSection>
              <div className="mb-5 flex items-center gap-4">
                <div className="h-px w-10 bg-gold" />
                <span className="label-caps text-gold">Proceso</span>
              </div>
              <h2 id="process-heading" className="editorial-heading text-[clamp(2.2rem,5vw,4rem)] font-medium text-offwhite">
                De idea a obra terminada en <em className="italic text-gold">6 pasos</em>
              </h2>
            </AnimatedSection>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <AnimatedSection delay={0.2}>
              <p className="text-[0.95rem] font-light leading-[1.9] text-muted-light">
                Un método probado en más de 47 proyectos. Transparencia total en cada fase, desde la primera visita hasta la entrega de llaves.
              </p>
            </AnimatedSection>
          </div>
        </div>

        {/* Timeline */}
        <div className="mt-20">
          {/* Connecting line */}
          <div className="relative">
            <div className="absolute left-0 right-0 top-0 hidden h-px bg-gradient-to-r from-border/0 via-border/40 to-border/0 lg:block" />
          </div>

          <div className="grid gap-0 md:grid-cols-2 lg:grid-cols-3">
            {steps.map((step, i) => (
              <AnimatedSection key={step.number} delay={0.1 + i * 0.08}>
                <div className="group relative flex h-full flex-col border-l border-border/20 py-8 pl-8 transition-all duration-600 hover:border-gold/40 lg:border-l-0 lg:border-t lg:border-border/20 lg:pl-0 lg:pt-10 lg:pb-0 lg:pr-8 lg:hover:border-gold/40">
                  {/* Step dot */}
                  <div className="absolute -left-[5px] top-10 h-2.5 w-2.5 border border-border/40 bg-charcoal-light transition-all duration-500 group-hover:border-gold group-hover:bg-gold/20 lg:-top-[5px] lg:left-0" />

                  {/* Number + Badge */}
                  <div className="flex items-center gap-3">
                    <span className="editorial-heading text-2xl font-medium text-gold/30 transition-colors duration-500 group-hover:text-gold">
                      {step.number}
                    </span>
                    {step.badge && (
                      <span className="border border-gold/25 bg-gold/5 px-2.5 py-0.5 text-[0.6rem] font-medium tracking-wider uppercase text-gold">
                        {step.badge}
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  <h3 className="mt-4 editorial-heading text-[1.15rem] font-medium text-offwhite">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="mt-3 text-[0.82rem] font-light leading-[1.8] text-muted-light">
                    {step.description}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
