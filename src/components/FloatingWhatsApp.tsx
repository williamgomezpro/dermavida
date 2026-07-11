import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageCircle, X } from "lucide-react";

export default function FloatingWhatsApp() {
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    // Show tooltip nudge 3.5 seconds after page load for neuromarketing engagement
    const timer = setTimeout(() => {
      setShowTooltip(true);
    }, 3500);

    return () => clearTimeout(timer);
  }, []);

  const waUrl = `https://wa.me/56933821258?text=${encodeURIComponent(
    "Hola Dermavida, quiero reservar una hora. ¿Me pueden ayudar?"
  )}`;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3 pointer-events-none">
      {/* Tooltip Nudge (CRO) */}
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, y: 15, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="pointer-events-auto relative max-w-xs bg-white-warm text-cafe border border-gold-primary/20 shadow-xl rounded-2xl p-4 flex gap-3 shadow-gold-subtle"
          >
            {/* Close button */}
            <button
              onClick={() => setShowTooltip(false)}
              className="absolute top-2 right-2 text-cafe/40 hover:text-cafe transition-colors cursor-pointer"
              aria-label="Cerrar notificación"
            >
              <X className="w-3.5 h-3.5" />
            </button>
            
            {/* Avatar representation of receptionist */}
            <div className="relative flex-shrink-0 w-10 h-10 rounded-full overflow-hidden border border-gold-primary/10">
              <img
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=150&auto=format&fit=crop"
                alt="Soporte Dermavida"
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-white-warm animate-ping" />
              <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-white-warm" />
            </div>

            <div className="flex-1 text-left pr-4">
              <p className="text-xs font-semibold text-cafe/50 mb-0.5">Asistente Dermavida</p>
              <p className="text-xs text-cafe/85 font-light leading-snug">
                Hola, ¿cómo estás? Te ayudo a agendar tu evaluación dermatológica en segundos.
              </p>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setShowTooltip(false)}
                className="inline-flex items-center gap-1 mt-2 text-xs font-semibold text-gold-primary hover:text-gold-soft transition-colors"
              >
                Preguntar ahora &rarr;
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Button */}
      <motion.a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Agendar reserva por WhatsApp"
        initial={{ scale: 0, rotate: -45 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 20, delay: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="pointer-events-auto flex items-center justify-center w-14 h-14 md:w-16 md:h-16 rounded-full bg-[#25D366] text-white shadow-lg shadow-green-500/20 hover:shadow-green-500/40 hover:bg-[#20ba5a] transition-all duration-300 relative group"
      >
        {/* Pulsing ring */}
        <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-35 animate-ping pointer-events-none group-hover:hidden" />
        
        <MessageCircle className="w-7 h-7 md:w-8 md:h-8 fill-current" />
        
        {/* Small tooltip bubble next to button */}
        <span className="absolute right-20 bg-cafe text-white-warm text-xs font-medium px-3 py-1.5 rounded-lg opacity-0 translate-x-2 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 whitespace-nowrap shadow-md border border-gold-primary/10">
          ¿Dudas? Chatea con nosotros
        </span>
      </motion.a>
    </div>
  );
}
