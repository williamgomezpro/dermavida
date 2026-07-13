import { motion } from "motion/react";
import SectionTitle from "./SectionTitle";
import TreatmentCard from "./TreatmentCard";
import { Treatment } from "../types";

export default function Tratamientos() {
  const treatmentsData: Treatment[] = [
    {
      id: "clinica",
      category: "Dermatología clínica",
      title: "Salud Real de la Piel",
      description: "Diagnóstico, prevención y tratamiento para afecciones agudas y crónicas que alteran la barrera cutánea.",
      icon: "shield",
      services: [
        "Tratamiento de Acné activo",
        "Control de Rosácea y rojeces",
        "Dermatitis, eccemas y alergias",
        "Manejo clínico de Psoriasis",
        "Evaluación preventiva de lunares",
        "Lesiones y alteraciones de la piel",
      ],
      waMessage: "Hola Dermavida, me interesa consultar por una evaluación de Dermatología Clínica. ¿Me pueden ayudar a reservar una hora?",
    },
    {
      id: "estetica",
      category: "Estética dermatológica",
      title: "Estética Avanzada",
      description: "Mejora textura, luminosidad y firmeza cutánea con resultados naturales, discretos y progresivos.",
      icon: "sparkles",
      services: [
        "Limpieza facial médica profunda",
        "Bioestimulación (Colágeno)",
        "Ácido hialurónico y rellenos",
        "Peelings químicos médicos",
        "Atenuación de líneas de expresión",
        "Rejuvenecimiento facial integrado",
      ],
      waMessage: "Hola Dermavida, me interesa consultar por tratamientos de Estética Dermatológica. ¿Me pueden ayudar a reservar una hora?",
    },
    {
      id: "tricologia",
      category: "Tricología capilar",
      title: "Salud y Cuidado Capilar",
      description: "Cuidamos el origen de las alteraciones del folículo para ayudarte a recuperar densidad, vitalidad y seguridad.",
      icon: "scissors",
      services: [
        "Caída del cabello (Alopecia)",
        "Debilitamiento capilar progresivo",
        "Evaluación del cuero cabelludo",
        "Mesoterapia y bioestimulación capilar",
        "Planes capilares personalizados",
      ],
      waMessage: "Hola Dermavida, me interesa consultar por tratamientos de Tricología y Salud Capilar. ¿Me pueden ayudar a reservar una hora?",
    },
    {
      id: "laser",
      category: "Láser y depilación",
      title: "Tecnología Láser Precisa",
      description: "Equipamiento de alta gama para una piel más uniforme, suave, libre de vello y sin imperfecciones.",
      icon: "zap",
      services: [
        "Depilación láser médica",
        "Tecnología GentleMax Pro",
        "Tratamiento de manchas (Léntigos)",
        "Lesiones vasculares y arañitas",
        "Fotorejuvenecimiento láser facial",
      ],
      waMessage: "Hola Dermavida, me interesa consultar por tratamientos Láser y Depilación. ¿Me pueden ayudar a reservar una hora?",
    },
  ];

  return (
    <section
      id="tratamientos"
      className="bg-marfil py-20 md:py-32 overflow-hidden border-t border-gold-primary/10 relative"
    >
      {/* Decorative ambient elements */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-sage/5 rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute top-10 right-0 w-80 h-80 bg-gold-primary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Editorial Section Header */}
        <SectionTitle
          badge="Nuestra Especialidad"
          title="Tratamientos pensados para lo que tu piel necesita hoy."
          subtitle="Desde salud dermatológica hasta estética avanzada y cuidado capilar. Todo empieza con una evaluación personalizada para comprender la salud e historia de tu piel."
          theme="light"
        />

        {/* 4-Column Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 items-stretch">
          {treatmentsData.map((treatment, index) => (
            <TreatmentCard key={treatment.id} treatment={treatment} index={index} />
          ))}
        </div>

        {/* Dynamic Trust Footnote */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-16 text-center"
        >
          <p className="text-xs md:text-sm text-cafe/50 font-light italic max-w-2xl mx-auto leading-relaxed">
            * Importante: Los procedimientos médicos y estéticos de Dermavida están sujetos a una evaluación profesional previa realizada por nuestras especialistas clínicas acreditadas.
          </p>
        </motion.div>

      </div>
    </section>
  );
}
