import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Sparkles, Calendar, ArrowRight, ShieldCheck, Award, Heart } from "lucide-react";

export default function Hero() {
  const [isDesktop, setIsDesktop] = useState(true);

  useEffect(() => {
    // Only load the heavy video payload if the screen is large enough (desktop)
    const checkIsDesktop = () => setIsDesktop(window.innerWidth > 768);
    checkIsDesktop();
    window.addEventListener("resize", checkIsDesktop);
    return () => window.removeEventListener("resize", checkIsDesktop);
  }, []);

  const waUrl = `https://wa.me/56933821258?text=${encodeURIComponent(
    "Hola Dermavida, vengo de la web y me gustaría reservar una hora de atención. ¿Qué horas tienen disponibles?"
  )}`;

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-12 overflow-hidden bg-white-warm">
      
      {/* BACKGROUND CLINICAL VISUALS (Hybrid Video & Image Fallback) */}
      <div className="absolute inset-0 z-0">
        
        {/* VIDEO ELEMENT (Auto-reproduce, silent, playsinline for iOS, covered scale) */}
        {isDesktop ? (
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="none"
            poster="https://lh3.googleusercontent.com/d/1IHU-n6wBww5eM-Cui5YfQ0PZpvMgpLUO"
            className="w-full h-full object-cover object-center filter saturate-[0.85] contrast-[1.01]"
          >
            <source src="https://docs.google.com/uc?export=download&id=1xOEigo3js7umv30sAat0FFBzeFQMjgcl" type="video/mp4" />
            <source src="https://lh3.googleusercontent.com/d/1xOEigo3js7umv30sAat0FFBzeFQMjgcl" type="video/quicktime" />
            <img
              src="https://lh3.googleusercontent.com/d/1IHU-n6wBww5eM-Cui5YfQ0PZpvMgpLUO"
              alt="Tratamiento Facial Dermavida"
              className="w-full h-full object-cover object-center"
            />
          </video>
        ) : (
          <img
            src="https://lh3.googleusercontent.com/d/1IHU-n6wBww5eM-Cui5YfQ0PZpvMgpLUO"
            alt="Tratamiento Facial Dermavida"
            className="w-full h-full object-cover object-center filter saturate-[0.85] contrast-[1.01]"
          />
        )}
        
        {/* LIGHT LUMINOUS CLINICAL OVERLAY */}
        <div className="absolute inset-0 bg-gradient-to-r from-white-warm/95 via-white-warm/85 to-transparent md:block hidden" />
        {/* Mobile Light Overlay */}
        <div className="absolute inset-0 bg-white-warm/90 md:hidden block" />
        
        {/* Soft elegant warm golden/marfil glow overlay for cinematic texture */}
        <div className="absolute inset-0 bg-gradient-to-t from-beige-warm/40 via-transparent to-white-warm/30 mix-blend-multiply" />
      </div>

      {/* Hero Core Content */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center h-full">
        
        {/* Left column: Content */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          
          {/* H1 Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
            className="font-serif text-4xl md:text-5xl lg:text-6xl font-normal leading-tight text-cafe tracking-tight mb-6"
          >
            Tu piel puede verse más <br className="hidden md:block" />
            <span className="relative inline-block text-gold-primary italic font-serif font-semibold">
              sana
              <span className="absolute left-0 bottom-1 w-full h-[3px] bg-gold-soft/30 rounded" />
            </span>
            ,{" "}
            <span className="relative inline-block text-gold-primary italic font-serif font-semibold">
              luminosa
              <span className="absolute left-0 bottom-1 w-full h-[3px] bg-gold-soft/30 rounded" />
            </span>{" "}
            y{" "}
            <span className="relative inline-block text-gold-primary italic font-serif font-semibold">
              segura.
              <span className="absolute left-0 bottom-1 w-full h-[3px] bg-gold-soft/30 rounded" />
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-base md:text-lg font-light text-cafe/80 leading-relaxed max-w-2xl mb-8"
          >
            Tratamientos personalizados para cuidar tu piel, tu cabello y tu confianza con criterio profesional y resultados naturales.
          </motion.p>

          {/* Chips de Categorías */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.45 }}
            className="flex flex-wrap gap-2 md:gap-3 mb-10"
          >
            {["Dermatología clínica", "Estética avanzada", "Tricología", "Depilación láser"].map((chip, index) => (
              <span
                key={index}
                className="text-[11px] md:text-xs font-semibold px-4 py-2 rounded-full bg-white-warm border border-gold-primary/10 text-cafe/80 shadow-sm shadow-gold-subtle/5 hover:border-gold-primary/30 hover:bg-beige-warm transition-all duration-300"
              >
                {chip}
              </span>
            ))}
          </motion.div>

          {/* Actions CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto mb-10"
          >
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4.5 rounded-2xl bg-cafe text-white-warm font-semibold text-sm tracking-wide shadow-lg shadow-gold-primary/10 hover:bg-gold-primary hover:shadow-gold-hover transition-all duration-300 flex items-center justify-center gap-2 hover:scale-[1.01]"
            >
              <Calendar className="w-4 h-4 stroke-[2]" />
              <span>Reservar hora por WhatsApp</span>
            </a>
            
            <a
              href="#tratamientos"
              className="px-8 py-4.5 rounded-2xl bg-white-warm border border-gold-primary/20 text-cafe font-semibold text-sm tracking-wide hover:bg-beige-warm transition-all duration-300 flex items-center justify-center gap-2 hover:border-gold-primary"
            >
              <span>Ver tratamientos</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>

          {/* Trust indicators (Pilar de Confianza CRO / Neuromarketing) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.75 }}
            className="grid grid-cols-3 gap-6 border-t border-gold-primary/10 pt-6 w-full max-w-lg"
          >
            <div className="flex items-center gap-2.5">
              <span className="p-1 rounded-lg bg-sage/20 text-cafe">
                <Heart className="w-4 h-4 text-gold-primary" />
              </span>
              <span className="text-xs font-semibold text-cafe/80 leading-tight">Atención cercana</span>
            </div>
            
            <div className="flex items-center gap-2.5">
              <span className="p-1 rounded-lg bg-sage/20 text-cafe">
                <Award className="w-4 h-4 text-gold-primary" />
              </span>
              <span className="text-xs font-semibold text-cafe/80 leading-tight">Resultados naturales</span>
            </div>

            <div className="flex items-center gap-2.5">
              <span className="p-1 rounded-lg bg-sage/20 text-cafe">
                <ShieldCheck className="w-4 h-4 text-gold-primary" />
              </span>
              <span className="text-xs font-semibold text-cafe/80 leading-tight">Evaluación profesional</span>
            </div>
          </motion.div>

          {/* Microcopy reducción de fricción */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.9 }}
            className="text-[11px] text-cafe/40 font-light mt-3 pl-1"
          >
            * Agenda fácil. Atención cercana. Evaluación profesional. Respuesta rápida.
          </motion.p>
        </div>

        {/* Right column: Optional decorative elements / Badge details (hidden in mobile for focal speed) */}
        <div className="lg:col-span-5 hidden lg:flex justify-end relative">
          {/* Cinematic liquid glass floating badge */}
          <motion.div
            initial={{ opacity: 0, x: 50, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ type: "spring", stiffness: 100, damping: 25, delay: 0.45 }}
            className="glass-premium border border-gold-primary/20 shadow-xl rounded-3xl p-6 max-w-xs relative overflow-hidden"
          >
            <div className="absolute -top-12 -right-12 w-24 h-24 bg-gold-soft/10 rounded-full blur-2xl" />
            
            <div className="flex items-center gap-4 mb-4">
              <div className="w-10 h-10 rounded-full bg-gold-primary/10 flex items-center justify-center text-gold-primary">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-serif font-bold text-cafe">Criterio Médico</p>
                <p className="text-[10px] uppercase text-gold-primary tracking-wider font-semibold">Salud primero</p>
              </div>
            </div>
            
            <p className="text-xs font-light text-cafe/85 leading-relaxed">
              No creemos en los cambios drásticos. Realzamos tu belleza natural cuidando la salud clínica de tu piel y tu cuero cabelludo.
            </p>

            <div className="mt-4 flex items-center justify-between border-t border-gold-primary/10 pt-3">
              <span className="text-[10px] font-semibold tracking-wider text-cafe/50 uppercase">Clínica Providencia</span>
              <span className="text-[10px] text-gold-primary font-bold">100% Personalizado</span>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
