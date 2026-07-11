import { motion } from "motion/react";
import { Eye, Shield, Users, Award, HelpCircle } from "lucide-react";
import SectionTitle from "./SectionTitle";

export default function Nosotros() {
  const values = [
    {
      title: "Mirada médica",
      subtitle: "Evaluamos antes de tratar.",
      description: "Cualquier procedimiento estético o capilar se inicia con una comprensión profunda de tu historial clínico, asegurando un plan seguro y adecuado.",
      icon: Eye,
    },
    {
      title: "Belleza natural",
      subtitle: "Realzamos sin exagerar.",
      description: "Nuestra filosofía es refrescar y rejuvenecer respetando tus rasgos individuales. Buscamos resultados armoniosos y elegantes, nunca artificiales.",
      icon: Award,
    },
    {
      title: "Plan personalizado",
      subtitle: "Cada piel tiene una historia.",
      description: "Creamos regímenes de tratamiento y cuidado domiciliario específicos para ti. Tu tipo de piel, estilo de vida y objetivos guían cada decisión.",
      icon: Users,
    },
    {
      title: "Tecnología segura",
      subtitle: "Tratamientos con respaldo profesional.",
      description: "Utilizamos equipamiento de última generación y productos de laboratorios líderes con aprobación sanitaria y evidencia clínica comprobada.",
      icon: Shield,
    },
  ];

  return (
    <section
      id="nosotros"
      className="relative bg-black-pure py-20 md:py-32 overflow-hidden border-t border-gold-primary/10"
    >
      {/* Decorative subtle background gradients */}
      <div className="absolute top-0 left-1/4 w-[400px] h-[400px] bg-gold-primary/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[300px] h-[300px] bg-gold-soft/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Title component (Dark theme) */}
        <SectionTitle
          badge="Nuestra Filosofía"
          title="Ciencia, estética y cuidado real en un solo lugar."
          subtitle="En Dermavida unimos dermatología clínica, estética avanzada y tricología para ayudarte a cuidar tu piel y tu cabello con criterio médico, tecnología y un trato cercano."
          theme="dark"
        />

        {/* Content Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 md:gap-16 items-center">
          
          {/* Left Column: Visual image (placeholders for instagram override) */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-5 relative group"
          >
            {/* Visual Frame */}
            <div className="absolute inset-0 border border-gold-primary/20 rounded-3xl translate-x-3 translate-y-3 group-hover:translate-x-1 group-hover:translate-y-1 transition-transform duration-500 pointer-events-none" />
            
            <div className="relative rounded-3xl overflow-hidden aspect-[4/5] bg-cafe">
              <img
                src="https://images.unsplash.com/photo-1629909615184-74f495363b67?q=80&w=800&auto=format&fit=crop"
                alt="Clínica Dermavida Providencia"
                width="800"
                height="1000"
                className="w-full h-full object-cover filter brightness-90 saturate-[0.85] group-hover:scale-105 transition-transform duration-700 ease-out"
                loading="lazy"
              />
              {/* Glass subtle card overlapping */}
              <div className="absolute bottom-6 left-6 right-6 p-5 glass-dark rounded-2xl border border-gold-soft/20 text-left">
                <span className="text-[10px] uppercase tracking-wider text-gold-soft font-semibold block mb-1">
                  Espacio Clínico
                </span>
                <p className="text-white-warm text-sm font-light font-serif">
                  Ubicados en el corazón de Providencia, diseñamos un espacio donde la calidez humana se encuentra con el rigor científico.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Values grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {values.map((val, idx) => {
              const Icon = val.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1, ease: "easeOut" }}
                  className="p-6 rounded-2xl glass-dark border border-gold-primary/10 hover:border-gold-primary/30 transition-all duration-300 text-left flex flex-col justify-between"
                >
                  <div>
                    {/* Icon wrapper */}
                    <div className="w-10 h-10 rounded-xl bg-gold-primary/10 border border-gold-primary/20 flex items-center justify-center text-gold-soft mb-4">
                      <Icon className="w-5 h-5 stroke-[1.5]" />
                    </div>

                    <h3 className="text-lg font-serif font-bold text-white-warm mb-1">
                      {val.title}
                    </h3>
                    <p className="text-xs font-semibold text-gold-primary uppercase tracking-wider mb-2.5">
                      {val.subtitle}
                    </p>
                    <p className="text-xs md:text-sm font-light text-marfil/70 leading-relaxed">
                      {val.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>

        {/* Dynamic call to action row (reduces friction) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-16 md:mt-24 p-8 rounded-3xl border border-gold-primary/15 bg-gradient-to-r from-cafe/40 to-black-pure text-center max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div className="text-left">
            <h3 className="text-xl md:text-2xl font-serif text-white-warm mb-1">
              ¿No sabes qué tratamiento es el adecuado para ti?
            </h3>
            <p className="text-xs md:text-sm font-light text-marfil/60">
              No empieces con dudas. Agenda hoy una evaluación integral para que diseñemos tu plan de salud personalizado.
            </p>
          </div>
          <a
            href={`https://wa.me/56933821258?text=${encodeURIComponent(
              "Hola Dermavida, me gustaría agendar una evaluación para saber qué tratamiento me conviene. ¿Me pueden ayudar?"
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 px-6 py-3.5 rounded-xl bg-gold-primary hover:bg-gold-soft text-white-warm font-semibold text-xs tracking-wider transition-all duration-300 shadow-md"
          >
            QUIERO UNA EVALUACIÓN
          </a>
        </motion.div>

      </div>
    </section>
  );
}
