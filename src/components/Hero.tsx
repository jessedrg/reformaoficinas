"use client";

import { motion } from "framer-motion";

const ease = [0.16, 1, 0.3, 1] as const;

export default function Hero() {
  return (
    <section className="relative min-h-[100dvh] overflow-hidden bg-charcoal" role="banner">
      {/* Full-bleed cinematic background */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center anim-scale-in"
          style={{ backgroundImage: "url(https://images.unsplash.com/photo-1497366216548-37526070297c?w=1800&h=1200&fit=crop&q=85)" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/85 to-charcoal/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-charcoal/50" />
      </div>

      {/* Architectural grid overlay */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.02]">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="archgrid" width="100" height="100" patternUnits="userSpaceOnUse">
              <path d="M 100 0 L 0 0 0 100" fill="none" stroke="#F5F3EE" strokeWidth="0.3" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#archgrid)" />
        </svg>
      </div>

      {/* Golden diagonal lines */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 2.5, delay: 1, ease }}
          className="absolute top-[20%] -left-20 h-px w-[140%] origin-left rotate-[15deg] bg-gradient-to-r from-transparent via-gold/12 to-transparent"
        />
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 3, delay: 1.4, ease }}
          className="absolute top-[75%] -left-20 h-px w-[140%] origin-left -rotate-[10deg] bg-gradient-to-r from-transparent via-offwhite/[0.04] to-transparent"
        />
      </div>

      {/* Side vertical index */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 1.2 }}
        className="pointer-events-none absolute left-6 top-1/2 -translate-y-1/2 hidden xl:flex flex-col items-center gap-5"
      >
        <div className="h-20 w-px bg-gradient-to-b from-transparent via-gold/20 to-transparent" />
        <span className="label-caps text-gold/40 -rotate-90 whitespace-nowrap" style={{ fontSize: "0.5rem", letterSpacing: "0.35em" }}>
          FORMA Studio · Est. 2019
        </span>
        <div className="h-20 w-px bg-gradient-to-b from-transparent via-gold/20 to-transparent" />
      </motion.div>

      {/* Right side project counter */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
        className="pointer-events-none absolute right-8 bottom-1/3 hidden xl:flex flex-col items-end gap-2"
      >
        <span className="editorial-heading text-[3rem] font-medium text-gold/20">47</span>
        <span className="label-caps text-offwhite/20" style={{ fontSize: "0.45rem" }}>Proyectos</span>
      </motion.div>

      {/* Main content */}
      <div className="relative z-10 mx-auto flex min-h-[100dvh] max-w-[1400px] flex-col justify-center px-6 py-24 lg:px-20">
        <div className="max-w-4xl">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2, ease }}
            className="mb-6 flex items-center gap-4"
          >
            <div className="h-px w-12 bg-gold" />
            <span className="label-caps text-gold" style={{ fontSize: "0.55rem" }}>Reformas corporativas de alto nivel</span>
          </motion.div>

          {/* Headline — cinematic stagger */}
          <h1 className="text-balance">
            <motion.span
              initial={{ opacity: 0, y: 60, rotateX: -15 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 1.2, delay: 0.3, ease }}
              className="editorial-heading block text-[clamp(2.2rem,5.5vw,5rem)] font-medium leading-[0.95] text-offwhite"
            >
              Tu oficina
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 60, rotateX: -15 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 1.2, delay: 0.45, ease }}
              className="editorial-heading block text-[clamp(2.2rem,5.5vw,5rem)] font-medium leading-[0.95] text-offwhite"
            >
              debería ser tu mejor
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 60, rotateX: -15 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 1.2, delay: 0.6, ease }}
              className="editorial-heading block text-[clamp(2.2rem,5.5vw,5rem)] font-medium italic text-gold leading-[0.95]"
            >
              argumento de ventas.
            </motion.span>
          </h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.9, ease }}
            className="mt-8 max-w-lg text-[0.95rem] font-light leading-[1.75] text-offwhite/50"
          >
            Reforma integral de oficinas corporativas de 100 a 5.000 m² llave en mano.
            Diseño, ejecución y 2 años de garantía. Sin desviaciones de presupuesto.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.15, ease }}
            className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
          >
            <a
              href="tel:+34919934658"
              className="group relative inline-flex items-center justify-center gap-2.5 overflow-hidden bg-gold px-8 py-3.5 transition-all duration-700 hover:shadow-[0_0_60px_rgba(201,168,76,0.25)]"
            >
              <span className="relative z-10 flex items-center gap-2 text-[0.72rem] font-medium tracking-wider uppercase text-charcoal">
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                Llámanos: 919 934 658
              </span>
              <span className="absolute inset-0 -translate-x-full bg-gold-light transition-transform duration-700 group-hover:translate-x-0" />
            </a>
            <a
              href="#proyectos"
              className="group inline-flex items-center justify-center gap-2 border border-offwhite/10 px-8 py-3.5 text-[0.72rem] font-light tracking-wider uppercase text-offwhite/60 transition-all duration-700 hover:border-gold/30 hover:text-gold"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-offwhite/20 transition-colors duration-500 group-hover:bg-gold" />
              Ver proyectos
            </a>
          </motion.div>
        </div>

        {/* Trust bar — floating bottom strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.6, ease }}
          className="mt-16 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-offwhite/[0.06] pt-6"
        >
          {[
            { num: "47", label: "proyectos entregados" },
            { num: "120K", label: "m² reformados" },
            { num: "4.9", label: "valoración media" },
            { num: "0", label: "desviaciones de presupuesto" },
          ].map((item, i) => (
            <div key={i} className="flex items-baseline gap-2.5">
              <span className="editorial-heading text-[1.1rem] font-medium text-gold/80">{item.num}</span>
              <span className="text-[0.6rem] font-light tracking-wide text-offwhite/30">{item.label}</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          className="h-12 w-px bg-gradient-to-b from-gold/40 to-transparent"
        />
      </motion.div>
    </section>
  );
}
