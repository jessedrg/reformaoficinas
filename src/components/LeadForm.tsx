"use client";

import AnimatedSection from "./AnimatedSection";

const whyUs = [
  "Presupuesto cerrado sin desviaciones",
  "Project manager dedicado a tu proyecto",
  "Entrega en plazo garantizada por contrato",
  "Garantía post-obra de 2 años incluida",
  "Sin subcontratas opacas: equipos propios",
  "Más de 120.000 m² reformados en España",
];

export default function LeadForm() {
  return (
    <section id="contacto" className="relative bg-charcoal py-32 lg:py-44" aria-labelledby="contact-heading">
      {/* Ambient */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-gold/[0.03] blur-[200px]" />

      <div className="relative mx-auto max-w-[1400px] px-6 lg:px-10">
        <div className="grid gap-16 lg:grid-cols-12 lg:items-center lg:gap-20">
          {/* Left — CTA */}
          <div className="lg:col-span-7">
            <AnimatedSection>
              <div className="mb-5 flex items-center gap-4">
                <div className="h-px w-10 bg-gold" />
                <span className="label-caps text-gold">Contacto</span>
              </div>
              <h2 id="contact-heading" className="editorial-heading text-[clamp(2rem,4.5vw,3.5rem)] font-medium text-offwhite">
                Hablemos de tu <em className="italic text-gold">proyecto</em>
              </h2>
              <p className="mt-6 max-w-lg text-[1.05rem] font-light leading-[1.9] text-muted-light">
                Una llamada de 15 minutos es todo lo que necesitamos para entender tu espacio, tus objetivos y darte una primera orientación de plazos y presupuesto. Sin compromiso.
              </p>
            </AnimatedSection>

            {/* Phone CTA */}
            <AnimatedSection delay={0.2}>
              <div className="mt-12">
                <a
                  href="tel:+34919934658"
                  className="group relative inline-flex items-center gap-3 overflow-hidden bg-gold px-8 py-4 transition-all duration-500 hover:shadow-[0_0_60px_rgba(201,168,76,0.2)]"
                >
                  <span className="relative z-10 flex items-center gap-3">
                    <svg className="h-5 w-5 text-charcoal" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <span className="flex flex-col items-start">
                      <span className="text-[0.6rem] font-medium tracking-wider uppercase text-charcoal/60">Llámanos ahora</span>
                      <span className="text-[1.25rem] font-bold tracking-wide text-charcoal" style={{ fontFamily: "var(--font-body)" }}>
                        919 934 658
                      </span>
                    </span>
                  </span>
                  <span className="absolute inset-0 -translate-x-full bg-gold-light transition-transform duration-500 group-hover:translate-x-0" />
                </a>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
                  <a href="mailto:proyectos@reformadeoficinas.com"
                    className="text-[0.85rem] font-light text-muted-light transition-colors duration-500 hover:text-gold">
                    proyectos@reformadeoficinas.com
                  </a>
                  <span className="hidden h-3 w-px bg-border/30 sm:block" />
                  <span className="text-[0.8rem] font-light text-muted">
                    Lun – Vie · 9:00 – 19:00
                  </span>
                </div>
              </div>
            </AnimatedSection>

            {/* Trust bullets */}
            <AnimatedSection delay={0.35}>
              <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3">
                {whyUs.map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <div className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-gold" />
                    <span className="text-[0.78rem] font-light leading-relaxed text-muted-light">{item}</span>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>

          {/* Right — Image */}
          <div className="lg:col-span-5">
            <AnimatedSection delay={0.3}>
              <div className="relative">
                <div className="relative overflow-hidden">
                  <div className="aspect-[3/4]">
                    <div className="h-full w-full bg-cover bg-center"
                      style={{ backgroundImage: "url(https://images.unsplash.com/photo-1497215842964-222b430dc094?w=700&h=933&fit=crop&q=80)" }} />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/10 to-charcoal/30" />
                </div>
                {/* Decorative frames */}
                <div className="absolute -inset-3 border border-gold/10" />
                <div className="absolute -inset-6 border border-offwhite/[0.03]" />
                {/* Caption overlay */}
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="flex items-center gap-3">
                    <div className="h-px flex-1 bg-gold/25" />
                    <span className="label-caps text-gold/50" style={{ fontSize: "0.5rem" }}>
                      +47 proyectos entregados
                    </span>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  );
}
