import { motion } from "motion/react";
import SectionTitle from "./SectionTitle";
import ReviewCard from "./ReviewCard";
import { Review } from "../types";
import { Sparkles, ArrowUpRight } from "lucide-react";

export default function Resenas() {
  const reviewsData: Review[] = [
    {
      id: "rev1",
      name: "Camila R.",
      rating: 5,
      text: "Me explicaron todo con calma. Sentí confianza desde el primer minuto. Tenía miedo por mi rosácea pero la doctora fue sumamente cuidadosa.",
      treatmentName: "Control de Rosácea",
      date: "Hace 1 semana",
    },
    {
      id: "rev2",
      name: "Francisca M.",
      rating: 5,
      text: "Mi piel se ve más luminosa, tersa y cuidada. El trato fue excelente y los resultados sumamente naturales, justo lo que estaba buscando.",
      treatmentName: "Bioestimulación",
      date: "Hace 3 semanas",
    },
    {
      id: "rev3",
      name: "Daniela V.",
      rating: 5,
      text: "Agendar por WhatsApp fue sumamente fácil y la atención del equipo de recepción muy cercana. La puntualidad de la clínica es excelente.",
      treatmentName: "Evaluación Médica",
      date: "Hace 1 mes",
    },
    {
      id: "rev4",
      name: "María José P.",
      rating: 5,
      text: "Me encantó que primero evaluaran clínicamente mi piel antes de recomendar cualquier tratamiento. Te guían con mucha ética profesional.",
      treatmentName: "Limpieza Facial Profunda",
      date: "Hace 2 meses",
    },
  ];

  return (
    <section
      id="resenas"
      className="bg-white-warm py-20 md:py-32 overflow-hidden border-t border-gold-primary/10 relative"
    >
      {/* Dynamic ambient blur background */}
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-gold-soft/5 rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-beige-warm/60 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Editorial Section Header */}
        <SectionTitle
          badge="Experiencias Dermavida"
          title="Pacientes que vuelven a confiar en su piel."
          subtitle="Conoce el testimonio de personas reales que han vivido la experiencia de un cuidado dermatológico ético, cercano y con criterio profesional en Providencia."
          theme="light"
        />

        {/* Reviews Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 items-stretch mb-16">
          {reviewsData.map((review, index) => (
            <ReviewCard key={review.id} review={review} index={index} />
          ))}
        </div>

        {/* CTA Intermedio (CRO Engagement Nudge) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl mx-auto p-8 md:p-12 rounded-[32px] bg-gradient-to-tr from-marfil to-beige-warm border border-gold-primary/20 shadow-gold-subtle text-center relative overflow-hidden group"
        >
          {/* Decorative element */}
          <div className="absolute -top-16 -left-16 w-32 h-32 bg-gold-primary/5 rounded-full blur-2xl" />
          <div className="absolute -bottom-16 -right-16 w-32 h-32 bg-sage/10 rounded-full blur-2xl animate-pulse" />

          <div className="relative z-10 flex flex-col items-center">
            
            <div className="w-12 h-12 rounded-full bg-gold-primary/10 border border-gold-primary/20 flex items-center justify-center text-gold-primary mb-6 group-hover:scale-110 transition-transform duration-300">
              <Sparkles className="w-5 h-5 animate-spin" style={{ animationDuration: "12s" }} />
            </div>

            <h3 className="font-serif text-2xl md:text-4xl text-cafe mb-3 max-w-xl leading-tight">
              No empieces con dudas. <br />
              <span className="text-gold-primary font-semibold italic">Empieza con una evaluación.</span>
            </h3>

            <p className="text-sm md:text-base font-light text-cafe/75 max-w-lg leading-relaxed mb-8">
              Permite que una especialista acreditada examine de cerca tu tipo de piel o folículo capilar para diseñar un plan exclusivo de acuerdo a lo que verdaderamente necesitas.
            </p>

            <a
              href={`https://wa.me/56933821258?text=${encodeURIComponent(
                "Hola Dermavida, quiero reservar mi evaluación inicial. ¿Qué días y horarios tienen disponibles?"
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 bg-cafe text-white-warm font-semibold text-sm tracking-wide rounded-2xl hover:bg-gold-primary hover:shadow-lg transition-all duration-300 transform active:scale-95 border border-cafe hover:border-gold-primary group"
            >
              <span>Quiero reservar mi evaluación</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            {/* Microcopy */}
            <p className="text-[10px] uppercase tracking-widest text-cafe/40 font-semibold mt-4">
              Atención presencial en Providencia &middot; Reserva prioritaria por WhatsApp
            </p>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
