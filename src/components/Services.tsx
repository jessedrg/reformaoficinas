"use client";

import AnimatedSection from "./AnimatedSection";

const services = [
  {
    number: "01",
    title: "Reforma integral llave en mano",
    description: "Desde el diseño inicial hasta la entrega final. Un único contrato, un único responsable, cero preocupaciones.",
    featured: true,
  },
  {
    number: "02",
    title: "Diseño de espacios de trabajo",
    description: "Espacios que potencian la productividad, reflejan tu marca y atraen talento. Interiorismo corporativo con criterio.",
    featured: false,
  },
  {
    number: "03",
    title: "Instalaciones técnicas",
    description: "Climatización, electricidad, telecomunicaciones y seguridad. Todo integrado en el proyecto desde el primer día.",
    featured: false,
  },
  {
    number: "04",
    title: "Mobiliario y equipamiento",
    description: "Selección, suministro e instalación de mobiliario de contrato. Ergonomía, estética y presupuesto alineados.",
    featured: true,
  },
  {
    number: "05",
    title: "Gestión de licencias y permisos",
    description: "Nos encargamos de toda la tramitación administrativa. Licencias de obra, actividad y certificados necesarios.",
    featured: false,
  },
  {
    number: "06",
    title: "Mantenimiento post-obra",
    description: "Servicio de mantenimiento preventivo y correctivo. Tu oficina siempre en perfecto estado operativo.",
    featured: false,
  },
];

export default function Services() {
  return (
    <section id="servicios" className="relative bg-charcoal py-32 lg:py-44" aria-labelledby="services-heading">
      <div className="pointer-events-none absolute left-0 top-0 h-full w-1/4 bg-gradient-to-r from-gold/[0.015] to-transparent" />

      <div className="relative mx-auto max-w-[1400px] px-6 lg:px-10">
        {/* Header */}
        <AnimatedSection>
          <div className="mb-5 flex items-center gap-4">
            <div className="h-px w-10 bg-gold" />
            <span className="label-caps text-gold">Servicios</span>
          </div>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <h2 id="services-heading" className="editorial-heading text-[clamp(2.2rem,5vw,4rem)] font-medium text-offwhite lg:col-span-7">
              Todo lo que necesitas, <br className="hidden lg:block" />
              <em className="italic text-gold">un solo interlocutor</em>
            </h2>
            <p className="text-[0.95rem] font-light leading-[1.9] text-muted-light lg:col-span-4 lg:col-start-9">
              Nos encargamos de cada detalle para que tú puedas centrarte en lo que importa: tu negocio.
            </p>
          </div>
        </AnimatedSection>

        {/* Asymmetric grid */}
        <div className="mt-20 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <AnimatedSection
              key={service.number}
              delay={0.1 + i * 0.08}
              className={service.featured ? "md:col-span-2 lg:col-span-1" : ""}
            >
              <div className="card-hover group relative flex h-full flex-col overflow-hidden border border-border/15 bg-charcoal-light">
                {/* Top accent */}
                <div className="h-px w-0 bg-gold transition-all duration-700 group-hover:w-full" />

                <div className="relative flex flex-1 flex-col p-8 lg:p-10">
                  {/* Ambient glow on hover */}
                  <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gold/0 blur-[60px] transition-all duration-700 group-hover:bg-gold/[0.06]" />

                  <div className="relative">
                    {/* Number */}
                    <span className="label-caps text-gold/25 transition-colors duration-500 group-hover:text-gold/50" style={{ fontSize: "0.6rem" }}>
                      {service.number}
                    </span>

                    {/* Title */}
                    <h3 className="mt-4 editorial-heading text-[1.2rem] font-medium leading-snug text-offwhite">
                      {service.title}
                    </h3>

                    {/* Divider */}
                    <div className="my-5 h-px w-6 bg-border/40 transition-all duration-700 group-hover:w-12 group-hover:bg-gold/30" />

                    {/* Description */}
                    <p className="text-[0.82rem] font-light leading-[1.8] text-muted-light">
                      {service.description}
                    </p>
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
