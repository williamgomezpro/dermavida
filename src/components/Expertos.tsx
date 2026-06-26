import { motion } from "motion/react";
import SectionTitle from "./SectionTitle";
import ExpertCard from "./ExpertCard";
import { Expert } from "../types";
import { Info } from "lucide-react";

export default function Expertos() {
  const expertsData: Expert[] = [
    {
      id: "exp1",
      name: "Dra. Valentina Rojas",
      role: "Dermatología Clínica & Integral",
      description: "Especialista con amplio recorrido clínico en el manejo de barreras cutáneas sensibles, acné severo, rosácea inflamatoria y mapeo dermatológico de lunares preventivos.",
      image: "https://images.unsplash.com/photo-1594824813573-246434de83fb?q=80&w=400&auto=format&fit=crop",
      specialties: ["Acné Clínico", "Rosácea", "Lunares", "Piel Sensible"],
    },
    {
      id: "exp2",
      name: "Dra. Antonia Morales",
      role: "Estética Dermatológica & Rejuvenecimiento",
      description: "Especialista en armonización facial sutil y bioestimuladores de colágeno, enfocada en la elegancia de resultados imperceptibles que preservan tu expresividad.",
      image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=400&auto=format&fit=crop",
      specialties: ["Bioestimulación", "Ácido Hialurónico", "Peelings", "Láser CO2"],
    },
    {
      id: "exp3",
      name: "Tricóloga Sofía Herrera",
      role: "Tricología Capilar & Salud Folicular",
      description: "Dedicada al diagnóstico, prevención y control de la pérdida de densidad capilar y alopecias, diseñando planes terapéuticos dirigidos a restaurar la salud del folículo.",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop",
      specialties: ["Caída Capilar", "Alopecia", "Mesoterapia", "Salud del Cuero Cabelludo"],
    },
  ];

  return (
    <section
      id="expertos"
      className="bg-marfil py-20 md:py-32 overflow-hidden border-t border-gold-primary/10 relative"
    >
      {/* Decorative background visual elements */}
      <div className="absolute top-1/4 right-10 w-80 h-80 bg-gold-primary/5 rounded-full blur-[90px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-10 w-96 h-96 bg-sage/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <SectionTitle
          badge="Nuestro Equipo"
          title="Expertos que escuchan antes de tratar."
          subtitle="Un equipo de profesionales dedicadas a la salud integral de tu piel y tu cabello. Con criterio médico riguroso, tecnología avanzada y un trato genuinamente humano."
          theme="light"
        />

        {/* Informative Developer/Client Note (as explicitly requested by the user) */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10 max-w-2xl mx-auto bg-beige-warm/60 border border-gold-primary/15 rounded-2xl p-4 flex gap-3 text-left"
        >
          <Info className="w-5 h-5 text-gold-primary mt-0.5 flex-shrink-0" />
          <div className="text-xs text-cafe/75 leading-relaxed">
            <span className="font-semibold text-cafe">Nota de integración:</span> Reemplazar estos perfiles con los nombres, biografías y fotografías reales del equipo clínico del centro Dermavida.
          </div>
        </motion.div>

        {/* 3-Column Profile Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {expertsData.map((expert, index) => (
            <ExpertCard key={expert.id} expert={expert} index={index} />
          ))}
        </div>

        {/* Interactive clinic trust pillar badge below cards */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <span className="text-[11px] font-semibold text-gold-primary bg-white-warm px-4 py-2 rounded-full border border-gold-primary/10 uppercase tracking-[0.18em] shadow-sm">
            Atención ética &middot; Acompañamiento profesional personalizado
          </span>
        </motion.div>

      </div>
    </section>
  );
}
