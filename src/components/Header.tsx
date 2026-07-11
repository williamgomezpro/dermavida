import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, PhoneCall } from "lucide-react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Monitor scrolling to change header transparency/shadow style
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Nosotros", href: "#nosotros" },
    { name: "Tratamientos", href: "#tratamientos" },
    { name: "Reseñas", href: "#resenas" },
    { name: "Equipo", href: "#expertos" },
    { name: "Contacto", href: "#footer" },
  ];

  const waUrl = `https://wa.me/56933821258?text=${encodeURIComponent(
    "Hola Dermavida, me gustaría reservar una hora de atención. ¿Qué horas tienen disponibles?"
  )}`;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          scrolled
            ? "py-4 bg-white-warm/85 backdrop-blur-md shadow-gold-subtle border-b border-gold-primary/10"
            : "py-6 bg-transparent border-b border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          
          {/* Logo Brand */}
          <a
            href="#"
            className="flex items-center select-none group"
            aria-label="Dermavida Inicio"
          >
            <img
              src="https://lh3.googleusercontent.com/d/1pqRaB6_FskBVDOvBKka2ktKbMenOWCBu"
              alt="Dermavida Logo"
              width="180"
              height="64"
              referrerPolicy="no-referrer"
              className="h-12 md:h-16 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
            />
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 bg-beige-warm/40 px-6 py-2.5 rounded-full border border-gold-primary/10 backdrop-blur-sm">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-light text-cafe/80 hover:text-gold-primary transition-colors duration-300 relative group py-1"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-gold-primary group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </nav>

          {/* Desktop Call to Action Button */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="tel:223310524"
              className="text-xs font-semibold text-cafe/75 hover:text-cafe transition-colors flex items-center gap-1.5"
            >
              <PhoneCall className="w-3.5 h-3.5 text-gold-primary" />
              <span>223310524</span>
            </a>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-full bg-cafe text-white-warm text-xs font-medium tracking-wider hover:bg-gold-primary hover:shadow-md transition-all duration-300 transform active:scale-95 border border-cafe hover:border-gold-primary"
            >
              RESERVAR HORA
            </a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-full hover:bg-beige-warm/60 transition-colors text-cafe cursor-pointer"
            aria-label="Abrir menú"
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Overlay using AnimatePresence */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-30 bg-black-pure/45 backdrop-blur-sm md:hidden"
            onClick={() => setIsOpen(false)}
          >
            {/* Drawer Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="absolute top-0 right-0 bottom-0 w-4/5 max-w-sm bg-white-warm p-8 pt-24 shadow-2xl flex flex-col justify-between border-l border-gold-primary/15"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Links list */}
              <div className="flex flex-col gap-6">
                <span className="text-xs font-semibold text-gold-primary uppercase tracking-[0.2em] mb-2 block border-b border-gold-primary/10 pb-2">
                  Navegación
                </span>
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="text-xl font-serif font-light text-cafe hover:text-gold-primary transition-colors duration-300 block"
                  >
                    {link.name}
                  </a>
                ))}
              </div>

              {/* Bottom Drawer Call to Action */}
              <div className="space-y-4 pt-8 border-t border-gold-primary/10">
                <div className="text-xs text-cafe/60 font-light leading-relaxed">
                  <p className="font-semibold text-cafe">Dermavida Providencia</p>
                  <p>Guardia Vieja 255, oficina 207</p>
                  <p className="mt-1">Teléfono: 223310524</p>
                </div>
                
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsOpen(false)}
                  className="w-full inline-flex items-center justify-center py-4 rounded-xl bg-cafe text-white-warm font-medium tracking-wider text-sm hover:bg-gold-primary transition-all duration-300"
                >
                  RESERVAR POR WHATSAPP
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
