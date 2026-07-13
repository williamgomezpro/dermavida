import React from "react";
import { motion } from "motion/react";

interface SectionTitleProps {
  id?: string;
  badge: string;
  title: string;
  subtitle?: string;
  theme?: "light" | "dark";
  align?: "left" | "center";
}

export default function SectionTitle({
  id,
  badge,
  title,
  subtitle,
  theme = "light",
  align = "center",
}: SectionTitleProps) {
  const isDark = theme === "dark";
  const isLeft = align === "left";

  return (
    <motion.div
      id={id}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`max-w-3xl mb-12 md:mb-16 ${
        isLeft ? "text-left" : "mx-auto text-center"
      }`}
    >
      <div
        className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-[11px] font-medium tracking-[0.2em] uppercase mb-4 ${
          isDark
            ? "bg-cafe/40 border-gold-primary/30 text-gold-soft"
            : "bg-beige-warm border-gold-primary/20 text-gold-primary"
        }`}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-gold-primary animate-pulse" />
        {badge}
      </div>

      <h2
        className={`text-3xl md:text-5xl font-serif tracking-tight leading-tight ${
          isDark ? "text-white-warm" : "text-cafe"
        }`}
      >
        {title}
      </h2>

      {subtitle && (
        <p
          className={`mt-4 text-base md:text-lg font-light leading-relaxed max-w-2xl ${
            isLeft ? "" : "mx-auto"
          } ${isDark ? "text-marfil/70" : "text-cafe/70"}`}
        >
          {subtitle}
        </p>
      )}

      <div
        className={`mt-6 h-[1px] w-24 bg-gradient-to-r from-transparent via-gold-primary to-transparent ${
          isLeft ? "mr-auto" : "mx-auto"
        }`}
      />
    </motion.div>
  );
}
