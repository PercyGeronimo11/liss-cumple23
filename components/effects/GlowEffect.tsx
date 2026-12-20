"use client";

import { motion } from "framer-motion";

interface GlowEffectProps {
  color?: "gold" | "pink" | "cream";
  size?: "sm" | "md" | "lg";
  className?: string;
}

const colorMap = {
  gold: "bg-gold/10",
  pink: "bg-pastel-pink/10",
  cream: "bg-cream/5",
};

const sizeMap = {
  sm: "h-48 w-48 blur-[80px]",
  md: "h-72 w-72 blur-[100px]",
  lg: "h-96 w-96 blur-[120px]",
};

export function GlowEffect({
  color = "gold",
  size = "md",
  className = "",
}: GlowEffectProps) {
  return (
    <motion.div
      className={`pointer-events-none absolute rounded-full ${colorMap[color]} ${sizeMap[size]} ${className}`}
      animate={{ opacity: [0.3, 0.6, 0.3], scale: [1, 1.1, 1] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}
