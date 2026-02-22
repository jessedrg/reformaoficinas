"use client";

const cities = [
  "Madrid", "Barcelona", "Valencia", "Sevilla", "Bilbao", "Zaragoza", "Málaga",
];

const navLinks = [
  { label: "Servicios", href: "#servicios" },
  { label: "Proceso", href: "#proceso" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "Testimonios", href: "#testimonios" },
  { label: "FAQ", href: "#faq" },
  { label: "Contacto", href: "tel:+34919934658" },
];

const legalLinks = [
  { label: "Aviso legal", href: "#" },
  { label: "Política de privacidad", href: "#" },
  { label: "Política de cookies", href: "#" },
];

export default function Footer() {
  return (
    <footer className="border-t border-border/15 bg-charcoal" role="contentinfo">
      {/* Top CTA strip */}
      <div className="border-b border-border/15">
        <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-6 px-6 py-14 md:flex-row lg:px-10">
          <div>
            <h3 className="editorial-heading text-[1.6rem] font-medium text-offwhite">
              ¿Listo para transformar tu espacio?
            </h3>
            <p className="mt-2 text-[0.85rem] font-light text-muted-light">
              Primera consulta gratuita. Sin compromiso.
            </p>
          </div>
          <a
            href="tel:+34919934658"
            className="group relative inline-flex items-center gap-2.5 overflow-hidden border border-gold bg-gold/10 px-6 py-3 text-[0.7rem] font-medium tracking-wider uppercase text-gold transition-all duration-500 hover:bg-gold hover:text-charcoal"
          >
            <svg className="relative z-10 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            <span className="relative z-10">Llamar: 919 934 658</span>
          </a>
        </div>
      </div>

      {/* Main footer */}
      <div className="mx-auto max-w-[1400px] px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <a href="#" className="group inline-flex items-baseline gap-1.5">
              <span className="text-[1.35rem] font-bold tracking-[0.08em] text-offwhite transition-colors duration-500 group-hover:text-gold"
                style={{ fontFamily: "var(--font-body)" }}>
                FORMA
              </span>
              <span className="label-caps text-muted transition-colors duration-500 group-hover:text-gold/60"
                style={{ fontSize: "0.55rem", letterSpacing: "0.35em" }}>
                STUDIO
              </span>
            </a>
            <p className="mt-4 editorial-heading text-[0.95rem] font-normal italic text-muted-light">
              Espacios que trabajan por ti
            </p>
            <div className="mt-8 space-y-2">
              <a href="mailto:info@reformadeoficinas.com" className="block text-[0.82rem] font-light text-muted-light transition-colors duration-500 hover:text-gold">
                info@reformadeoficinas.com
              </a>
              <a href="tel:+34919934658" className="block text-[0.82rem] font-light text-muted-light transition-colors duration-500 hover:text-gold">
                +34 919 934 658
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 lg:col-start-6">
            <h4 className="label-caps text-muted" style={{ fontSize: "0.6rem" }}>Navegación</h4>
            <ul className="mt-6 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-[0.82rem] font-light text-muted-light transition-colors duration-500 hover:text-offwhite">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Cities — internal links */}
          <div className="lg:col-span-2">
            <h4 className="label-caps text-muted" style={{ fontSize: "0.6rem" }}>Ciudades</h4>
            <ul className="mt-6 space-y-3">
              {cities.map((city) => (
                <li key={city}>
                  <a href={`/reforma-oficinas-${city.toLowerCase()}`} className="text-[0.82rem] font-light text-muted-light transition-colors duration-500 hover:text-offwhite">
                    Oficinas {city}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social + Legal */}
          <div className="lg:col-span-2">
            <h4 className="label-caps text-muted" style={{ fontSize: "0.6rem" }}>Social</h4>
            <ul className="mt-6 space-y-3">
              <li>
                <a href="#" className="text-[0.82rem] font-light text-muted-light transition-colors duration-500 hover:text-offwhite" rel="noopener noreferrer">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href="#" className="text-[0.82rem] font-light text-muted-light transition-colors duration-500 hover:text-offwhite" rel="noopener noreferrer">
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-border/10">
        <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-4 px-6 py-6 md:flex-row lg:px-10">
          <p className="text-[0.7rem] font-light text-muted/60">
            © {new Date().getFullYear()} FORMA Studio. Todos los derechos reservados.
          </p>
          <div className="flex gap-6">
            {legalLinks.map((link) => (
              <a key={link.label} href={link.href} className="text-[0.7rem] font-light text-muted/60 transition-colors duration-500 hover:text-offwhite/60">
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
