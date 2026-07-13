import React from "react";
import { motion } from "motion/react";
import { Shield, Sparkles, Scissors, Zap, Check } from "lucide-react";
import { Treatment } from "../types";

interface TreatmentCardProps {
  key?: React.Key;
  treatment: Treatment;
  index: number;
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  shield: Shield,
  sparkles: Sparkles,
  scissors: Scissors,
  zap: Zap,
};

export default function TreatmentCard({ treatment, index }: TreatmentCardProps) {
  const IconComponent = iconMap[treatment.icon] || Sparkles;

  // Prefilled WhatsApp message
  const waUrl = `https://wa.me/56933821258?text=${encodeURIComponent(treatment.waMessage)}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.15, ease: "easeOut" }}
      whileHover={{ y: -8 }}
      className="group relative flex flex-col justify-between bg-white-warm/85 border border-gold-primary/15 rounded-3xl p-8 shadow-gold-subtle hover:shadow-gold-hover transition-all duration-500 overflow-hidden"
    >
      {/* Subtle shine effect on hover */}
      <div className="absolute inset-0 w-full h-full bg-gradient-to-tr from-transparent via-gold-soft/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out pointer-events-none" />

      <div>
        {/* Top Header inside card */}
        <div className="flex items-center justify-between mb-6">
          <div className="w-12 h-12 rounded-2xl bg-beige-warm border border-gold-primary/20 flex items-center justify-center text-gold-primary group-hover:bg-gold-primary group-hover:text-white-warm transition-all duration-300 shadow-sm">
            <IconComponent className="w-6 h-6 stroke-[1.5]" />
          </div>
          <span className="text-[11px] font-medium uppercase tracking-[0.15em] text-gold-primary/80 bg-beige-warm/50 px-3 py-1 rounded-full border border-gold-primary/10">
            {treatment.category}
          </span>
        </div>

        {/* Title & Description */}
        <h3 className="text-2xl font-serif text-cafe mb-3 group-hover:text-gold-primary transition-colors duration-300">
          {treatment.title}
        </h3>
        <p className="text-sm font-light text-cafe/75 leading-relaxed mb-6">
          {treatment.description}
        </p>

        {/* Services List */}
        <div className="space-y-2.5 mb-8 border-t border-gold-primary/10 pt-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-cafe/50 mb-3">
            Tratamientos destacados:
          </p>
          {treatment.services.map((service, sIdx) => (
            <div key={sIdx} className="flex items-start gap-2.5">
              <span className="mt-1 flex-shrink-0 w-3.5 h-3.5 rounded-full bg-sage/20 border border-sage/40 flex items-center justify-center text-sage">
                <Check className="w-2.5 h-2.5 stroke-[3]" />
              </span>
              <span className="text-sm text-cafe/85 font-normal leading-tight">
                {service}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Action Button */}
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Consultar sobre ${treatment.title}`}
        className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-cafe text-white-warm font-medium text-sm border border-cafe hover:bg-gold-primary hover:border-gold-primary hover:shadow-lg transition-all duration-300 group-hover:scale-[1.01]"
      >
        <span>Consultar tratamiento</span>
        <svg
          className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
        </svg>
      </a>
    </motion.div>
  );
}
