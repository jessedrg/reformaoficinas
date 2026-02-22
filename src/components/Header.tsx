"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Servicios", href: "#servicios" },
  { label: "Proceso", href: "#proceso" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "Testimonios", href: "#testimonios" },
  { label: "Contacto", href: "tel:+34919934658" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
          scrolled
            ? "glass-panel shadow-[0_1px_40px_rgba(0,0,0,0.4)]"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-5 lg:px-10">
          {/* Logo */}
          <a href="#" className="group relative flex items-baseline gap-1.5" aria-label="FORMA Studio — Inicio">
            <span className="text-[1.35rem] font-bold tracking-[0.08em] text-offwhite transition-colors duration-500 group-hover:text-gold"
              style={{ fontFamily: "var(--font-body)" }}>
              FORMA
            </span>
            <span className="label-caps text-muted transition-colors duration-500 group-hover:text-gold/60"
              style={{ fontSize: "0.55rem", letterSpacing: "0.35em" }}>
              STUDIO
            </span>
            <span className="absolute -bottom-1 left-0 h-px w-0 bg-gold transition-all duration-500 group-hover:w-full" />
          </a>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-10 lg:flex" role="navigation" aria-label="Navegación principal">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative py-1 text-[0.8rem] font-light tracking-wide text-muted-light transition-colors duration-500 hover:text-offwhite"
              >
                {link.label}
                <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-gold transition-all duration-500 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:block">
            <AnimatePresence>
              {scrolled ? (
                <motion.a
                  href="tel:+34919934658"
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="inline-flex items-center gap-2 border border-gold bg-gold/10 px-6 py-2.5 text-[0.75rem] font-medium tracking-wider uppercase text-gold backdrop-blur-sm transition-all duration-500 hover:bg-gold hover:text-charcoal"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-gold animate-pulse" />
                  Llamar ahora
                </motion.a>
              ) : (
                <motion.a
                  href="tel:+34919934658"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-[0.8rem] font-light text-muted-light transition-colors duration-500 hover:text-gold"
                >
                  919 934 658
                </motion.a>
              )}
            </AnimatePresence>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="relative z-50 flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
            aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
          >
            <motion.span
              animate={mobileOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
              className="block h-px w-6 bg-offwhite transition-colors"
            />
            <motion.span
              animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
              className="block h-px w-4 bg-offwhite transition-colors"
            />
            <motion.span
              animate={mobileOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
              className="block h-px w-6 bg-offwhite transition-colors"
            />
          </button>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-40 flex flex-col justify-center bg-charcoal lg:hidden"
          >
            <nav className="flex flex-col items-start gap-0 px-10">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.08, duration: 0.5 }}
                  className="editorial-heading border-b border-border/30 py-5 text-[2.5rem] text-offwhite transition-colors duration-300 hover:text-gold w-full"
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                href="tel:+34919934658"
                onClick={() => setMobileOpen(false)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.5 }}
                className="mt-10 border border-gold bg-gold/10 px-6 py-3 text-[0.75rem] font-medium tracking-wider uppercase text-gold transition-all duration-500 hover:bg-gold hover:text-charcoal"
              >
                Llamar: 919 934 658
              </motion.a>
            </nav>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="absolute bottom-10 left-10 text-xs font-light italic text-muted"
            >
              Espacios que trabajan por ti
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
