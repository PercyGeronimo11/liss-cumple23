"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { Button } from "@/components/ui/button";
import { FINAL_MESSAGE } from "@/lib/constants";
import { ConfettiEffect } from "@/components/effects/ConfettiEffect";
import { useExperience } from "@/hooks/useExperience";
import { useAudio } from "@/hooks/useAudio";

const StarField = dynamic(
  () => import("@/components/effects/StarField").then((m) => m.StarField),
  { ssr: false },
);

export function BirthdayFinale() {
  const { returnToCover } = useExperience();
  const { resetAudio } = useAudio();
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowConfetti(true), 800);
    return () => clearTimeout(timer);
  }, []);

  const handleReturn = () => {
    resetAudio();
    returnToCover();
  };

  return (
    <div className="fixed inset-0 overflow-hidden" style={{ backgroundColor: "#080808" }}>
      <StarField count={2500} />

      <div className="relative z-10 flex h-full flex-col items-center justify-center overflow-y-auto px-6 py-10 pb-24">
        <div className="mx-auto w-full max-w-2xl text-center">


          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 50 }}
            transition={{ duration: 1.4, delay: 0.6 }}
            className="heading-display mb-5 text-3xl md:text-6xl"
            style={{ color: "rgba(255, 226, 121, 0.7)" }}
          >
            {FINAL_MESSAGE.paragraphs[FINAL_MESSAGE.paragraphs.length - 1]}
          </motion.h1>

          <div className="space-y-6">
            {FINAL_MESSAGE.paragraphs.slice(0, -1).map((text, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 60 }}
                transition={{ delay: 1 + i * 0.4, duration: 1 }}
                className="heading-display text-base leading-relaxed md:text-xl"
                style={{ color: "rgba(245,240,232,0.8)" }}
              >
                {text}
              </motion.p>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, y: 50 }}
            transition={{ delay: 2.2, duration: 1 }}
            className="heading-display mt-12 text-lg italic"
            style={{ color: "rgba(201,169,98,0.85)" }}
          >
            {FINAL_MESSAGE.signature}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 30 }}
            transition={{ delay: 2.8, duration: 0.9 }}
            className="mt-14"
          >
            <Button variant="outline" size="lg" onClick={handleReturn}>
              Regresar al inicio
            </Button>
          </motion.div>
        </div>
      </div>

      {showConfetti && <ConfettiEffect active={showConfetti} />}
    </div>
  );
}
