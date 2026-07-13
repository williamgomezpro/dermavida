import React from "react";
import { motion } from "motion/react";
import { Star, Quote } from "lucide-react";
import { Review } from "../types";

interface ReviewCardProps {
  key?: React.Key;
  review: Review;
  index: number;
}

export default function ReviewCard({ review, index }: ReviewCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
      className="relative flex flex-col justify-between p-7 rounded-3xl glass-premium shadow-gold-subtle hover:shadow-gold-hover border border-gold-primary/10 transition-all duration-300 min-h-[220px] group"
    >
      {/* Decorative quote icon */}
      <div className="absolute top-4 right-4 text-gold-soft/20 group-hover:text-gold-soft/35 transition-colors duration-300">
        <Quote className="w-8 h-8 rotate-180" />
      </div>

      <div>
        {/* Rating Stars */}
        <div className="flex gap-1 mb-4">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`w-4 h-4 ${
                i < review.rating
                  ? "fill-gold-primary text-gold-primary"
                  : "text-gold-soft/30"
              }`}
            />
          ))}
        </div>

        {/* Testimonial Text */}
        <p className="text-cafe/85 font-light text-[14px] md:text-base leading-relaxed italic mb-6">
          "{review.text}"
        </p>
      </div>

      {/* Author details */}
      <div className="flex items-center justify-between border-t border-gold-primary/10 pt-4 mt-auto">
        <div>
          <h4 className="font-serif text-sm font-semibold text-cafe">
            {review.name}
          </h4>
          <span className="text-[10px] text-gold-primary font-medium uppercase tracking-[0.12em]">
            Paciente verificado
          </span>
        </div>
        <div className="bg-beige-warm px-2.5 py-1 rounded-lg border border-gold-primary/5">
          <span className="text-[10px] text-cafe/75 font-normal">
            {review.treatmentName}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
