import { MapPin, Phone, MessageSquare, Clock, Instagram, ShieldCheck } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { name: "Nosotros", href: "#nosotros" },
    { name: "Tratamientos", href: "#tratamientos" },
    { name: "Reseñas", href: "#resenas" },
    { name: "Equipo", href: "#expertos" },
  ];

  return (
    <footer id="footer" className="bg-black-pure text-white-warm pt-16 pb-8 border-t border-gold-primary/10 relative overflow-hidden">
      {/* Decorative ambient backdrop light */}
      <div className="absolute bottom-0 left-10 w-96 h-96 bg-gold-primary/5 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Core content grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 pb-12 border-b border-gold-primary/10">
          
          {/* Col 1: Branding & Description (4 cols) */}
          <div className="md:col-span-4 space-y-4">
            <a href="#" className="flex flex-col items-start select-none group">
              <span className="font-serif text-3xl font-normal tracking-[0.12em] text-white-warm group-hover:text-gold-soft transition-colors duration-300">
                DERMAVIDA
              </span>
              <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-gold-primary -mt-1 block">
                Dermatología Clínica & Estética
              </span>
            </a>
            
            <p className="text-sm font-light text-marfil/70 leading-relaxed max-w-sm">
              Dermatología clínica, estética y tricología para cuidar tu piel, tu cabello y tu confianza con el más alto estándar médico en Providencia.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://www.instagram.com/dermavida/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-cafe/40 border border-gold-primary/20 flex items-center justify-center text-gold-soft hover:bg-gold-primary hover:text-white-warm transition-all duration-300"
                aria-label="Instagram de Dermavida"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/56933821258"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-cafe/40 border border-gold-primary/20 flex items-center justify-center text-gold-soft hover:bg-gold-primary hover:text-white-warm transition-all duration-300"
                aria-label="WhatsApp de Dermavida"
              >
                <MessageSquare className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Navigation (2 cols) */}
          <div className="md:col-span-2 space-y-4 text-left">
            <h2 className="text-xs uppercase tracking-[0.2em] text-gold-primary font-semibold">
              Navegación
            </h2>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm font-light text-marfil/80 hover:text-gold-soft transition-colors duration-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Contact Details (3 cols) */}
          <div className="md:col-span-3 space-y-4 text-left">
            <h2 className="text-xs uppercase tracking-[0.2em] text-gold-primary font-semibold">
              Contacto
            </h2>
            <ul className="space-y-3 text-sm font-light text-marfil/90">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-gold-primary mt-0.5 flex-shrink-0" />
                <span>
                  Guardia Vieja 255, oficina 207,<br />
                  Providencia, Santiago, Chile.
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-gold-primary flex-shrink-0" />
                <a href="tel:223310524" className="hover:text-gold-soft transition-colors">
                  223310524
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageSquare className="w-4 h-4 text-gold-primary flex-shrink-0" />
                <a
                  href="https://wa.me/56933821258"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gold-soft transition-colors font-medium text-gold-soft"
                >
                  +56 9 3382 1258
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Horarios (3 cols) */}
          <div className="md:col-span-3 space-y-4 text-left">
            <h2 className="text-xs uppercase tracking-[0.2em] text-gold-primary font-semibold">
              Horario de Atención
            </h2>
            <ul className="space-y-3 text-sm font-light text-marfil/90">
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-gold-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-white-warm">Lunes a Viernes</p>
                  <p className="text-xs text-marfil/80">09:00 a 19:00 hrs</p>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-gold-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-white-warm">Sábado</p>
                  <p className="text-xs text-marfil/80">Con reserva de hora previa</p>
                </div>
              </li>
            </ul>
          </div>

        </div>

        {/* Disclaimer section (CRO and Clinical ethics requirement) */}
        <div className="py-6 border-b border-gold-primary/10">
          <div className="max-w-4xl flex items-start gap-3 bg-cafe/40 p-4 rounded-xl border border-gold-primary/15">
            <ShieldCheck className="w-5 h-5 text-gold-primary flex-shrink-0 mt-0.5" />
            <p className="text-[11px] md:text-xs font-light leading-relaxed text-marfil/80">
              <span className="font-semibold text-white-warm">Aviso ético:</span> La información contenida en este sitio web es exclusivamente de carácter informativo y promocional. En ningún caso reemplaza o sustituye una evaluación clínica, diagnóstico o tratamiento médico formal realizado presencialmente por un especialista calificado.
            </p>
          </div>
        </div>

        {/* Copyright, author credits */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-light text-marfil/60">
          <p>&copy; {currentYear} DERMAVIDA. Todos los derechos reservados.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-gold-soft transition-colors">Políticas de Privacidad</a>
            <span>&middot;</span>
            <a href="#" className="hover:text-gold-soft transition-colors">Términos y Condiciones</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
