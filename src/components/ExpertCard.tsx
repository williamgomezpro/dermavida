import React from "react";
import { motion } from "motion/react";
import { UserCheck, Calendar } from "lucide-react";
import { Expert } from "../types";

interface ExpertCardProps {
  key?: React.Key;
  expert: Expert;
  index: number;
}

export default function ExpertCard({ expert, index }: ExpertCardProps) {
  // WhatsApp booking link for specific doctor
  const article = expert.name.startsWith("Dr. ") ? "el" : "la";
  const waUrl = `https://wa.me/56933821258?text=${encodeURIComponent(
    `Hola Dermavida, me gustaría agendar una evaluación con ${article} ${expert.name}. ¿Me podrían indicar la disponibilidad?`
  )}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.15, ease: "easeOut" }}
      className="group bg-white-warm border border-gold-primary/10 rounded-3xl overflow-hidden shadow-gold-subtle hover:shadow-gold-hover transition-all duration-500 flex flex-col h-full"
    >
      {/* Image container with elegant background */}
      <div className="relative aspect-square w-full bg-beige-warm overflow-hidden">
        <img
          src={expert.image}
          alt={expert.name}
          width="500"
          height="500"
          className="w-full h-full object-cover object-top filter contrast-[1.02] saturate-[0.98] group-hover:scale-105 transition-transform duration-700 ease-out"
          loading="lazy"
        />
        {/* Subtle vignette / clinical gradient on image bottom */}
        <div className="absolute inset-0 bg-gradient-to-t from-cafe/45 via-transparent to-transparent opacity-60" />
        
        {/* Verification badge */}
        <div className="absolute bottom-4 left-4 bg-white-warm/95 backdrop-blur-md px-3 py-1 rounded-full border border-gold-primary/15 flex items-center gap-1.5 shadow-sm">
          <UserCheck className="w-3.5 h-3.5 text-gold-primary" />
          <span className="text-[10px] font-medium uppercase tracking-wider text-cafe">
            Médico Acreditado
          </span>
        </div>
      </div>

      {/* Profile Details */}
      <div className="p-6 md:p-8 flex flex-col flex-grow justify-between">
        <div>
          <span className="text-[11px] font-semibold text-gold-primary uppercase tracking-[0.15em] block mb-2">
            {expert.role}
          </span>
          <h3 className="text-2xl font-serif text-cafe mb-3 group-hover:text-gold-primary transition-colors duration-300">
            {expert.name}
          </h3>
          <p className="text-sm font-light text-cafe/75 leading-relaxed mb-6 italic">
            "{expert.description}"
          </p>

          {/* Specialties list */}
          <div className="flex flex-wrap gap-1.5 mb-8">
            {expert.specialties.map((spec, sIdx) => (
              <span
                key={sIdx}
                className="text-[11px] bg-beige-warm/85 text-cafe/85 border border-gold-primary/10 px-2.5 py-1 rounded-md font-medium"
              >
                {spec}
              </span>
            ))}
          </div>
        </div>

        {/* CTA Button to Request Appointment */}
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Reservar evaluación con ${expert.name}`}
          className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-transparent text-cafe font-medium text-sm border-2 border-cafe hover:bg-cafe hover:text-white-warm hover:shadow-md transition-all duration-300"
        >
          <Calendar className="w-4 h-4 stroke-[1.8]" />
          <span>Quiero una evaluación</span>
        </a>
      </div>
    </motion.div>
  );
}
