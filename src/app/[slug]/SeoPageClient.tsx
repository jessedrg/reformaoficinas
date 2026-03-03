"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { SeoPage } from "@/data/seo-pages";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import PhoneButton from "@/components/PhoneButton";

const heroImages = [
  "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&h=800&fit=crop&q=80",
  "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1200&h=800&fit=crop&q=80",
  "https://images.unsplash.com/photo-1604328698692-f76ea9498e76?w=1200&h=800&fit=crop&q=80",
  "https://images.unsplash.com/photo-1497215842964-222b430dc094?w=1200&h=800&fit=crop&q=80",
  "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=1200&h=800&fit=crop&q=80",
  "https://images.unsplash.com/photo-1568992687947-868a62a9f521?w=1200&h=800&fit=crop&q=80",
  "https://images.unsplash.com/photo-1556761175-4b46a572b786?w=1200&h=800&fit=crop&q=80",
];

function getImageForSlug(slug: string) {
  let hash = 0;
  for (let i = 0; i < slug.length; i++) hash = (hash * 31 + slug.charCodeAt(i)) | 0;
  return heroImages[Math.abs(hash) % heroImages.length];
}

const phoneSvg = (
  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
  </svg>
);

interface Props {
  page: SeoPage;
  related: SeoPage[];
}

export default function SeoPageClient({ page, related }: Props) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const heroImg = getImageForSlug(page.slug);

  return (
    <div className="noise-overlay">
      <Header />
      <WhatsAppButton />
      <PhoneButton />

      <main>
        {/* ─── HERO WITH IMAGE ─── */}
        <section className="relative min-h-[70vh] overflow-hidden bg-charcoal">
          {/* Background image */}
          <div className="absolute inset-0">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${heroImg})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/90 to-charcoal/50" />
            <div className="absolute inset-0 bg-charcoal/30" />
          </div>

          {/* Architectural grid */}
          <div className="pointer-events-none absolute inset-0 opacity-[0.02]">
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="pgrid" width="100" height="100" patternUnits="userSpaceOnUse">
                  <path d="M 100 0 L 0 0 0 100" fill="none" stroke="#F5F3EE" strokeWidth="0.3" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#pgrid)" />
            </svg>
          </div>

          <div className="relative z-10 mx-auto flex min-h-[70vh] max-w-[1400px] items-end px-6 pb-20 pt-40 lg:px-10">
            <div className="max-w-3xl">
              {/* Breadcrumb */}
              <nav aria-label="Breadcrumb" className="mb-8">
                <ol className="flex flex-wrap items-center gap-2 text-[0.65rem] font-light tracking-wide text-offwhite/40">
                  <li><a href="/" className="transition-colors hover:text-gold">Inicio</a></li>
                  <li><span>/</span></li>
                  {page.city && page.service ? (
                    <>
                      <li><a href={`/reforma-oficinas-${page.city.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"")}`} className="transition-colors hover:text-gold">{page.city}</a></li>
                      <li><span>/</span></li>
                      <li className="text-offwhite/60">{page.service}</li>
                    </>
                  ) : page.city ? (
                    <li className="text-offwhite/60">{page.city}</li>
                  ) : (
                    <li className="text-offwhite/60">{page.title}</li>
                  )}
                </ol>
              </nav>

              {/* Eyebrow */}
              <div className="mb-6 flex items-center gap-4">
                <div className="h-px w-10 bg-gold" />
                <span className="label-caps text-gold">
                  {page.city || "España"}{page.service ? ` · ${page.service}` : ""}
                </span>
              </div>

              {/* H1 */}
              <h1 className="editorial-heading text-[clamp(2.4rem,6vw,5rem)] font-medium leading-[0.95] text-offwhite">
                {page.h1}
              </h1>

              {/* Intro */}
              <p className="mt-8 max-w-2xl text-[1.05rem] font-light leading-[1.9] text-offwhite/60">
                {page.intro.split("\n\n")[0]}
              </p>

              {/* CTA */}
              <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
                <a href="tel:+34919934658"
                  className="group relative inline-flex items-center gap-2.5 overflow-hidden bg-gold px-7 py-3.5 transition-all duration-500 hover:shadow-[0_0_50px_rgba(201,168,76,0.2)]">
                  <span className="relative z-10 flex items-center gap-2 text-[0.72rem] font-medium tracking-wider uppercase text-charcoal">
                    {phoneSvg} Llámanos: 919 934 658
                  </span>
                  <span className="absolute inset-0 -translate-x-full bg-gold-light transition-transform duration-500 group-hover:translate-x-0" />
                </a>
                <a href="/" className="text-[0.72rem] font-light text-offwhite/40 transition-colors hover:text-gold">
                  ← Ver todos los servicios
                </a>
              </div>
            </div>
          </div>

          {/* Bottom gradient fade */}
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-charcoal-light to-transparent" />
        </section>

        {/* ─── STATS BAR ─── */}
        <section className="border-y border-border/15 bg-charcoal-light">
          <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
            <div className="grid grid-cols-2 lg:grid-cols-4">
              {[
                { value: "47", label: "proyectos completados" },
                { value: "+120K", label: "m² reformados" },
                { value: "4.9/5", label: "valoración media" },
                { value: "2 años", label: "garantía post-obra" },
              ].map((stat, i) => (
                <div key={i} className={`flex flex-col items-center justify-center py-8 lg:py-10 ${
                  i < 3 ? "lg:border-r lg:border-border/15" : ""
                } ${i < 2 ? "border-b border-border/15 lg:border-b-0" : ""}`}>
                  <span className="editorial-heading text-[clamp(1.6rem,3vw,2.2rem)] font-medium text-gold">{stat.value}</span>
                  <span className="mt-1 text-[0.6rem] font-light tracking-wider uppercase text-muted-light">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── BODY CONTENT ─── */}
        <section className="bg-charcoal-light py-24 lg:py-32">
          <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
            <div className="grid gap-16 lg:grid-cols-12 lg:gap-20">
              {/* Main content */}
              <article className="lg:col-span-8">
                {page.intro.split("\n\n").length > 1 && (
                  <p className="mb-14 text-[0.95rem] font-light leading-[1.9] text-muted-light">
                    {page.intro.split("\n\n").slice(1).join("\n\n")}
                  </p>
                )}

                {page.bodyBlocks.map((block, i) => (
                  <div key={i} className={`${i > 0 ? "mt-16 pt-16 border-t border-border/10" : ""}`}>
                    <h2 className="editorial-heading text-[clamp(1.5rem,3vw,2.2rem)] font-medium text-offwhite">
                      {block.heading}
                    </h2>
                    <div className="mt-2 mb-6 h-px w-12 bg-gold/30" />
                    {block.text.split("\n\n").map((p, j) => (
                      <p key={j} className="mt-5 text-[0.9rem] font-light leading-[1.9] text-muted-light whitespace-pre-line">
                        {p}
                      </p>
                    ))}

                    {/* Mid-content CTA after 2nd block */}
                    {i === 1 && (
                      <div className="mt-10 border border-gold/15 bg-charcoal/50 p-8 lg:p-10">
                        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                          <div>
                            <p className="editorial-heading text-[1.15rem] font-medium text-offwhite">
                              ¿Quieres saber más sobre tu proyecto{page.city ? ` en ${page.city}` : ""}?
                            </p>
                            <p className="mt-2 text-[0.82rem] font-light text-muted-light">
                              15 minutos de llamada = orientación de plazos y presupuesto
                            </p>
                          </div>
                          <a href="tel:+34919934658" className="inline-flex shrink-0 items-center gap-2 bg-gold px-6 py-3 text-[0.7rem] font-medium tracking-wider uppercase text-charcoal transition-all hover:bg-gold-light">
                            {phoneSvg} 919 934 658
                          </a>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </article>

              {/* Sidebar */}
              <aside className="lg:col-span-4">
                <div className="sticky top-28 space-y-6">
                  {/* Phone CTA card */}
                  <div className="relative overflow-hidden border border-gold/20 bg-charcoal">
                    <div className="h-px w-full bg-gold" />
                    <div className="p-8">
                      <h3 className="editorial-heading text-[1.2rem] font-medium text-offwhite">Consulta gratuita</h3>
                      <p className="mt-3 text-[0.82rem] font-light leading-relaxed text-muted-light">
                        Llámanos y en 15 minutos te damos una primera orientación de plazos y presupuesto.
                      </p>
                      <a href="tel:+34919934658" className="mt-6 inline-flex items-center gap-2.5 bg-gold px-5 py-3 text-[0.72rem] font-medium tracking-wider uppercase text-charcoal transition-all hover:bg-gold-light">
                        {phoneSvg} 919 934 658
                      </a>
                      <div className="mt-4 flex items-center gap-4 text-[0.7rem] font-light text-muted">
                        <span>Lun – Vie</span>
                        <span className="h-3 w-px bg-border/30" />
                        <span>9:00 – 19:00</span>
                      </div>
                    </div>
                  </div>

                  {/* Sidebar image */}
                  <div className="relative overflow-hidden">
                    <div className="aspect-[4/3]">
                      <div className="h-full w-full bg-cover bg-center" style={{ backgroundImage: `url(${heroImg})` }} />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 to-transparent" />
                    <div className="absolute -inset-px border border-gold/[0.06]" />
                  </div>

                  {/* Related pages */}
                  {related.length > 0 && (
                    <div>
                      <h4 className="label-caps text-muted mb-4" style={{ fontSize: "0.6rem" }}>Servicios relacionados</h4>
                      <div className="space-y-2">
                        {related.map((r) => (
                          <a key={r.slug} href={`/${r.slug}`}
                            className="group flex items-center gap-3 border border-border/10 bg-charcoal p-4 transition-all duration-500 hover:border-gold/20">
                            <div className="h-1 w-1 rounded-full bg-gold/40 transition-colors group-hover:bg-gold" />
                            <span className="text-[0.82rem] font-light text-muted-light transition-colors group-hover:text-offwhite">{r.title}</span>
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* ─── FAQ ─── */}
        {page.faqs.length > 0 && (
          <section className="bg-charcoal py-24 lg:py-32">
            <div className="mx-auto max-w-[900px] px-6 lg:px-10">
              <div className="mb-5 flex items-center justify-center gap-4">
                <div className="h-px w-10 bg-gold" />
                <span className="label-caps text-gold">FAQ</span>
                <div className="h-px w-10 bg-gold" />
              </div>
              <h2 className="editorial-heading text-center text-[clamp(1.8rem,4vw,3rem)] font-medium text-offwhite">
                Preguntas frecuentes{page.city ? ` sobre reformas en ${page.city}` : ""}
              </h2>
              <div className="mt-14">
                {page.faqs.map((faq, i) => (
                  <div key={i} className={`border-b border-border/15 ${i === 0 ? "border-t" : ""}`}>
                    <button onClick={() => setOpenFaq(openFaq === i ? null : i)}
                      className="group flex w-full items-center justify-between py-7 text-left" aria-expanded={openFaq === i}>
                      <span className={`pr-8 text-[0.95rem] font-light transition-colors duration-500 ${openFaq === i ? "text-gold" : "text-offwhite group-hover:text-gold/80"}`}>
                        {faq.q}
                      </span>
                      <motion.div animate={{ rotate: openFaq === i ? 45 : 0 }} transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                        className="flex h-8 w-8 shrink-0 items-center justify-center border border-border/20 transition-all duration-500 group-hover:border-gold/30">
                        <span className={`text-lg font-light ${openFaq === i ? "text-gold" : "text-muted"}`}>+</span>
                      </motion.div>
                    </button>
                    <AnimatePresence>
                      {openFaq === i && (
                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }} className="overflow-hidden">
                          <p className="pb-7 pr-16 text-[0.85rem] font-light leading-[1.9] text-muted-light">{faq.a}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
