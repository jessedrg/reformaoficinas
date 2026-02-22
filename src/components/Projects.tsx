"use client";

import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";

const projects = [
  {
    name: "Sede corporativa",
    city: "Madrid",
    area: "800 m²",
    sector: "Consultoría financiera",
    duration: "10 semanas",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=900&h=1200&fit=crop&q=80",
    idx: "01",
  },
  {
    name: "Oficinas tech",
    city: "Barcelona",
    area: "450 m²",
    sector: "Startup tecnológica",
    duration: "7 semanas",
    image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=900&h=1200&fit=crop&q=80",
    idx: "02",
  },
  {
    name: "Despacho jurídico",
    city: "Valencia",
    area: "220 m²",
    sector: "Sector legal",
    duration: "5 semanas",
    image: "https://images.unsplash.com/photo-1604328698692-f76ea9498e76?w=900&h=1200&fit=crop&q=80",
    idx: "03",
  },
  {
    name: "Espacio de innovación",
    city: "Bilbao",
    area: "340 m²",
    sector: "Tecnología",
    duration: "6 semanas",
    image: "https://images.unsplash.com/photo-1568992687947-868a62a9f521?w=900&h=1200&fit=crop&q=80",
    idx: "04",
  },
];

export default function Projects() {
  return (
    <section id="proyectos" className="relative bg-charcoal-light py-32 lg:py-48" aria-labelledby="projects-heading">
      {/* Ambient */}
      <div className="pointer-events-none absolute right-0 top-0 h-[600px] w-[600px] rounded-full bg-gold/[0.02] blur-[200px]" />

      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        {/* Header */}
        <AnimatedSection>
          <div className="mb-5 flex items-center gap-4">
            <div className="h-px w-12 bg-gold" />
            <span className="label-caps text-gold">Portfolio</span>
          </div>
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <h2 id="projects-heading" className="editorial-heading text-[clamp(2rem,4.5vw,3.5rem)] font-medium text-offwhite text-balance">
                Espacios que <em className="italic text-gold">inspiran</em>
              </h2>
              <p className="mt-5 max-w-lg text-[0.9rem] font-light leading-relaxed text-muted-light">
                Cada proyecto es una oportunidad de crear algo excepcional. Estos son algunos de los espacios que hemos transformado.
              </p>
            </div>
            <a href="tel:+34919934658" className="group inline-flex shrink-0 items-center gap-3 text-[0.75rem] font-light tracking-wide text-gold transition-colors duration-500 hover:text-gold-light">
              Hablar sobre tu proyecto
              <svg className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </AnimatedSection>

        {/* Featured project — large cinematic card */}
        <AnimatedSection delay={0.15}>
          <div className="mt-20">
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
              className="group relative cursor-pointer overflow-hidden"
            >
              <div className="relative aspect-[21/9] overflow-hidden">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-[1.5s] ease-out group-hover:scale-105"
                  style={{ backgroundImage: `url(${projects[0].image})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-charcoal/90 via-charcoal/40 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent" />
                <div className="absolute inset-0 border border-offwhite/0 transition-all duration-700 group-hover:border-gold/15" />

                {/* Content overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-8 lg:p-14">
                  <div className="max-w-xl">
                    <div className="flex items-center gap-4 mb-4">
                      <span className="editorial-heading text-[2.5rem] font-medium text-gold/25">{projects[0].idx}</span>
                      <span className="label-caps text-offwhite/40" style={{ fontSize: "0.5rem" }}>{projects[0].sector}</span>
                    </div>
                    <h3 className="editorial-heading text-[clamp(1.8rem,4vw,3rem)] font-medium text-offwhite">
                      {projects[0].name}
                    </h3>
                    <div className="mt-4 flex items-center gap-4 text-[0.75rem] font-light text-offwhite/40">
                      <span>{projects[0].city}</span>
                      <span className="h-3 w-px bg-offwhite/10" />
                      <span>{projects[0].area}</span>
                      <span className="h-3 w-px bg-offwhite/10" />
                      <span>{projects[0].duration}</span>
                    </div>
                    <div className="mt-6 h-px w-0 bg-gold/60 transition-all duration-1000 group-hover:w-40" />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </AnimatedSection>

        {/* Grid — remaining projects */}
        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {projects.slice(1).map((project, i) => (
            <AnimatedSection key={project.name} delay={0.25 + i * 0.1}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
                className="group relative cursor-pointer overflow-hidden"
              >
                <div className="relative aspect-[3/4] overflow-hidden">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-[1.5s] ease-out group-hover:scale-110"
                    style={{ backgroundImage: `url(${project.image})` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/30 to-charcoal/5" />
                  <div className="absolute inset-0 border border-offwhite/0 transition-all duration-700 group-hover:border-gold/15" />

                  {/* Index number */}
                  <div className="absolute top-5 right-5">
                    <span className="editorial-heading text-[1.5rem] font-medium text-gold/20">{project.idx}</span>
                  </div>

                  {/* Sector tag */}
                  <div className="absolute top-5 left-5">
                    <span className="inline-block border border-offwhite/8 bg-charcoal/50 px-3 py-1.5 text-[0.55rem] font-medium tracking-[0.2em] uppercase text-offwhite/60 backdrop-blur-md">
                      {project.sector}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8">
                    <h3 className="editorial-heading text-[1.5rem] font-medium text-offwhite">
                      {project.name}
                    </h3>
                    <div className="mt-3 flex items-center gap-3 text-[0.7rem] font-light text-offwhite/40">
                      <span>{project.city}</span>
                      <span className="h-2.5 w-px bg-offwhite/10" />
                      <span>{project.area}</span>
                      <span className="h-2.5 w-px bg-offwhite/10" />
                      <span>{project.duration}</span>
                    </div>
                    <div className="mt-5 h-px w-0 bg-gold/50 transition-all duration-700 group-hover:w-full" />
                  </div>
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
