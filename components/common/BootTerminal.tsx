"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { BOOT, BOOT_SEQUENCE } from "@/lib/constants";
import { useExperience } from "@/hooks/useExperience";

export function BootTerminal() {
  const { setPhase } = useExperience();
  const [lines, setLines] = useState<string[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isComplete, setIsComplete] = useState(false);

  const showPhoto = currentIndex >= BOOT.photoRevealIndex;

  useEffect(() => {
    if (currentIndex >= BOOT_SEQUENCE.length) {
      setIsComplete(true);
      const timer = setTimeout(() => setPhase("act1"), 2000);
      return () => clearTimeout(timer);
    }

    const targetLine = BOOT_SEQUENCE[currentIndex];
    let charIndex = 0;

    const typeInterval = setInterval(() => {
      if (charIndex <= targetLine.length) {
        setCurrentText(targetLine.slice(0, charIndex));
        charIndex++;
      } else {
        clearInterval(typeInterval);
        setTimeout(() => {
          setLines((prev) => [...prev, targetLine]);
          setCurrentText("");
          setCurrentIndex((prev) => prev + 1);
        }, 400);
      }
    }, 45);

    return () => clearInterval(typeInterval);
  }, [currentIndex, setPhase]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center px-6"
      style={{ backgroundColor: "#080808" }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="flex w-full max-w-4xl flex-col items-center gap-10 md:flex-row md:items-center md:justify-center md:gap-14">
        <div
          className="w-full max-w-lg font-mono text-sm md:flex-1 md:text-base"
          style={{ color: "#f5f0e8" }}
        >
          {lines.map((line, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              className="mb-2"
              style={{ color: "rgba(245, 240, 232, 0.7)" }}
            >
              <span style={{ color: "#c9a962" }} className="mr-2">
                &gt;
              </span>
              {line}
            </motion.div>
          ))}
          {!isComplete && (
            <div style={{ color: "rgba(245, 240, 232, 0.9)" }}>
              <span style={{ color: "#c9a962" }} className="mr-2">
                &gt;
              </span>
              {currentText}
              <span className="animate-pulse" style={{ color: "#c9a962" }}>
                ▊
              </span>
            </div>
          )}
          {isComplete && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-6"
              style={{ color: "#c9a962" }}
            >
              <span className="mr-2">&gt;</span>
              Iniciando experiencia...
            </motion.div>
          )}
        </div>

        <AnimatePresence>
          {showPhoto && (
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              className="relative h-44 w-44 shrink-0 overflow-hidden rounded-2xl border md:order-last md:h-56 md:w-56"
              style={{
                borderColor: "rgba(201,169,98,0.35)",
                boxShadow: "0 20px 60px rgba(0,0,0,0.45)",
              }}
            >
              <Image
                src={BOOT.photoSrc}
                alt="Identidad verificada"
                fill
                className="object-cover object-[center_62%]"
                sizes="(max-width: 768px) 176px, 224px"
                priority
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, rgba(8,8,8,0.35) 0%, transparent 45%)",
                }}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
