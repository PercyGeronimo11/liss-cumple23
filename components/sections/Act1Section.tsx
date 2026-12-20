"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { ScrollReveal } from "@/components/animations/ScrollReveal";

interface Act1SectionProps {
  id: string;
  icon: LucideIcon;
  label: string;
  title: string;
  description: string;
  accent?: "gold" | "pink" | "cream";
  children?: ReactNode;
  reverse?: boolean;
}

const accentMap = {
  gold: "from-gold/10 to-transparent",
  pink: "from-pastel-pink/10 to-transparent",
  cream: "from-cream/5 to-transparent",
};

export function Act1Section({
  id,
  icon: Icon,
  label,
  title,
  description,
  accent = "gold",
  children,
  reverse = false,
}: Act1SectionProps) {
  return (
    <section id={id} className="section-padding relative overflow-hidden">
      <div
        className={`pointer-events-none absolute inset-0 bg-gradient-to-b ${accentMap[accent]}`}
      />

      <div
        className={`relative z-10 mx-auto flex max-w-6xl flex-col items-center gap-16 lg:gap-24 ${
          reverse ? "lg:flex-row-reverse" : "lg:flex-row"
        }`}
      >
        <ScrollReveal className="flex-1 text-center lg:text-left">
          <div className="mb-6 inline-flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5">
              <Icon size={18} className="text-gold/80" />
            </div>
            <span className="text-xs tracking-[0.3em] text-gold/60 uppercase">{label}</span>
          </div>

          <h2 className="heading-display mb-6 text-3xl text-cream md:text-5xl lg:text-6xl">
            {title}
          </h2>

          <p className="max-w-lg text-base leading-relaxed text-cream/50 md:text-lg">
            {description}
          </p>
        </ScrollReveal>

        {children && (
          <ScrollReveal delay={0.2} className="flex-1">
            {children}
          </ScrollReveal>
        )}
      </div>
    </section>
  );
}

export function SectionVisual({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`glass-panel relative aspect-[4/3] w-full overflow-hidden rounded-2xl ${className}`}
    >
      {children}
    </div>
  );
}

export function FloatingParticles({ count = 20 }: { count?: number }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: count }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute h-1 w-1 rounded-full bg-gold/30"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.2, 0.8, 0.2],
          }}
          transition={{
            duration: 3 + Math.random() * 4,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        />
      ))}
    </div>
  );
}
