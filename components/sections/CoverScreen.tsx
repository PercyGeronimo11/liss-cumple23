"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { COVER } from "@/lib/constants";
import { useExperience } from "@/hooks/useExperience";
import { useAudio } from "@/hooks/useAudio";

export function CoverScreen() {
  const { startExperience } = useExperience();
  const { startIntro } = useAudio();

  const handleStart = () => {
    startIntro();
    startExperience();
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 flex items-center justify-center overflow-hidden"
      style={{ backgroundColor: "#080808" }}
    >
      <motion.div
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 12, ease: "easeOut" }}
        className="absolute inset-0"
        style={{
          backgroundImage: `url(${COVER.backgroundImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(8,8,8,0.58) 0%, rgba(8,8,8,0.84) 55%, rgba(8,8,8,0.94) 100%)",
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-2xl flex-col items-center px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="relative mb-6 h-28 w-28 overflow-hidden rounded-2xl border sm:h-32 sm:w-32 md:mb-8 md:h-40 md:w-40"
          style={{
            borderColor: "rgba(201,169,98,0.4)",
            boxShadow: "0 18px 50px rgba(0,0,0,0.45)",
          }}
        >
          <Image
            src={COVER.photoSrc}
            alt={COVER.photoAlt}
            fill
            className="object-cover object-[center_62%]"
            sizes="(max-width: 768px) 128px, 160px"
            priority
          />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="mb-4 text-xs tracking-[0.45em] uppercase md:mb-5 md:text-sm"
          style={{ color: "rgba(201,169,98,0.75)" }}
        >
          {COVER.eyebrow}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="heading-display mb-4 text-4xl md:mb-6 md:text-6xl lg:text-7xl"
          style={{ color: "#f5f0e8" }}
        >
          {COVER.title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-10 max-w-md text-base leading-relaxed md:mb-14 md:text-lg"
          style={{ color: "rgba(245,240,232,0.58)" }}
        >
          {COVER.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <Button variant="gold" size="lg" onClick={handleStart}>
            {COVER.buttonLabel}
          </Button>
        </motion.div>
      </div>
    </motion.section>
  );
}
