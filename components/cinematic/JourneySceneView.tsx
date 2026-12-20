"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Plane, Flower2, Cloud, Cake, Quote } from "lucide-react";
import type { JourneyScene } from "@/types/experience";

const themeIcons = {
  travel: Plane,
  roses: Flower2,
  sky: Cloud,
  cake: Cake,
  quote: Quote,
};

const themeGradients = {
  travel: "from-gold/20 via-deep-black/60 to-pastel-pink/10",
  roses: "from-pastel-pink/25 via-deep-black/60 to-gold/10",
  sky: "from-sky-900/40 via-deep-black/60 to-gold/10",
  cake: "from-gold/20 via-deep-black/60 to-pastel-pink/15",
  quote: "from-cream/10 via-deep-black/60 to-gold/10",
};

export function JourneySceneView({ scene }: { scene: JourneyScene }) {
  const Icon = themeIcons[scene.theme];

  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden"
      style={{ backgroundColor: "#080808" }}
    >
      {scene.image && (
        <motion.div
          initial={{ scale: 1.12, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 8, ease: "easeOut" }}
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${scene.image})`,
            backgroundSize: "cover",
            backgroundPosition: scene.imagePosition ?? "center",
            filter: "blur(18px)",
          }}
        />
      )}

      <div className="absolute inset-0" style={{ background: "rgba(8,8,8,0.72)" }} />
      <div
        className={`absolute inset-0 bg-gradient-to-br ${themeGradients[scene.theme]}`}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center px-6 pb-28 pt-8 text-center md:px-8 md:pb-32">
        {scene.image && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative mb-5 h-[32vh] max-h-[240px] w-[72%] max-w-[240px] overflow-hidden rounded-2xl border md:mb-7 md:h-[36vh] md:max-h-[300px] md:max-w-[280px]"
            style={{
              borderColor: "rgba(201,169,98,0.35)",
              boxShadow: "0 18px 50px rgba(0,0,0,0.45)",
            }}
          >
            <Image
              src={scene.image}
              alt=""
              fill
              className="object-cover"
              style={{ objectPosition: scene.imagePosition ?? "center" }}
              sizes="(max-width: 768px) 240px, 280px"
              priority
            />
          </motion.div>
        )}

        <div className="mb-5 inline-flex items-center gap-3 md:mb-6">
          <div
            className="flex h-11 w-11 items-center justify-center rounded-full border"
            style={{
              borderColor: "rgba(201,169,98,0.3)",
              background: "rgba(255,255,255,0.04)",
            }}
          >
            <Icon size={20} style={{ color: "#c9a962" }} />
          </div>
          <span
            className="text-xs tracking-[0.35em] uppercase"
            style={{ color: "rgba(201,169,98,0.75)" }}
          >
            {scene.label}
          </span>
        </div>

        {scene.theme === "quote" && scene.quote ? (
          <blockquote
            className="heading-display text-3xl md:text-5xl lg:text-6xl"
            style={{ color: "#f5f0e8" }}
          >
            &ldquo;{scene.quote}&rdquo;
          </blockquote>
        ) : (
          <>
            <h2
              className="heading-display mb-4 text-3xl md:mb-6 md:text-5xl lg:text-6xl"
              style={{ color: "#f5f0e8" }}
            >
              {scene.title}
            </h2>
            {scene.description && (
              <p
                className="mx-auto max-w-xl text-sm leading-relaxed md:text-lg"
                style={{ color: "rgba(245,240,232,0.7)" }}
              >
                {scene.description}
              </p>
            )}
          </>
        )}
      </div>
    </div>
  );
}
