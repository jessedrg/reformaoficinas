"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AnimatedSection from "./AnimatedSection";

const faqs = [
  {
    question: "¿Cuánto tarda una reforma de oficinas?",
    answer:
      "El plazo depende del alcance del proyecto. Una reforma de 200-300 m² suele completarse en 6-8 semanas. Proyectos más grandes, de 500 a 1.000 m², requieren entre 10 y 14 semanas. Siempre establecemos un calendario detallado antes de empezar y garantizamos el cumplimiento por contrato.",
  },
  {
    question: "¿Podemos seguir trabajando durante la reforma?",
    answer:
      "Sí, en la mayoría de los casos es posible. Planificamos la obra por fases para minimizar la interrupción de la actividad. Si el proyecto requiere un desalojo temporal, te ayudamos a buscar alternativas y coordinamos la logística de la mudanza.",
  },
  {
    question: "¿Qué incluye el precio llave en mano?",
    answer:
      "Todo. Diseño de interiores, proyecto técnico, gestión de permisos, demoliciones, albañilería, instalaciones eléctricas, climatización, telecomunicaciones, pintura, suelos, carpintería, mobiliario y limpieza final. El precio que presupuestamos es el precio que pagas.",
  },
  {
    question: "¿Gestionáis los permisos y licencias?",
    answer:
      "Sí, nos encargamos de toda la tramitación: licencias de obra, certificados técnicos, permisos de actividad y cualquier documentación requerida por el ayuntamiento correspondiente. Es parte del servicio llave en mano.",
  },
  {
    question: "¿Trabajáis en toda España?",
    answer:
      "Operamos en las principales ciudades: Madrid, Barcelona, Valencia, Sevilla, Bilbao, Zaragoza y Málaga. Para proyectos de gran envergadura en otras ubicaciones, consúltanos y evaluaremos la viabilidad.",
  },
  {
    question: "¿Qué garantías ofrecéis?",
    answer:
      "Ofrecemos 2 años de garantía post-obra sobre todos los trabajos realizados. Esto incluye cualquier defecto de ejecución, problemas en instalaciones y acabados. Además, contamos con seguro de responsabilidad civil y garantía de cumplimiento de plazos.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="relative bg-charcoal py-32 lg:py-44" aria-labelledby="faq-heading">
      <div className="mx-auto max-w-[900px] px-6 lg:px-10">
        <AnimatedSection>
          <div className="text-center">
            <div className="mb-5 flex items-center justify-center gap-4">
              <div className="h-px w-10 bg-gold" />
              <span className="label-caps text-gold">FAQ</span>
              <div className="h-px w-10 bg-gold" />
            </div>
            <h2 id="faq-heading" className="editorial-heading text-[clamp(2.2rem,5vw,4rem)] font-medium text-offwhite">
              Preguntas <em className="italic text-gold">frecuentes</em>
            </h2>
          </div>
        </AnimatedSection>

        <div className="mt-20">
          {faqs.map((faq, i) => (
            <AnimatedSection key={i} delay={0.08 + i * 0.06}>
              <div className={`border-b border-border/15 ${i === 0 ? "border-t" : ""}`}>
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="group flex w-full items-center justify-between py-7 text-left"
                  aria-expanded={openIndex === i}
                >
                  <span className={`pr-8 text-[0.95rem] font-light transition-colors duration-500 ${
                    openIndex === i ? "text-gold" : "text-offwhite group-hover:text-gold/80"
                  }`}>
                    {faq.question}
                  </span>
                  <motion.div
                    animate={{ rotate: openIndex === i ? 45 : 0 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="flex h-8 w-8 shrink-0 items-center justify-center border border-border/20 transition-all duration-500 group-hover:border-gold/30"
                  >
                    <span className={`text-lg font-light transition-colors duration-500 ${
                      openIndex === i ? "text-gold" : "text-muted group-hover:text-gold/60"
                    }`}>
                      +
                    </span>
                  </motion.div>
                </button>
                <AnimatePresence>
                  {openIndex === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-7 pr-16 text-[0.85rem] font-light leading-[1.9] text-muted-light">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
