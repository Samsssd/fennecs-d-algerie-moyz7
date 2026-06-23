"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { DuneScene } from "@/components/DuneScene";
import { FennecMark } from "@/components/FennecMark";

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const yContent = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-[100svh] w-full items-center overflow-hidden"
    >
      <DuneScene variant="dusk" />

      {/* Voile pour la lisibilité du texte */}
      <div className="absolute inset-0 bg-gradient-to-r from-night-950/55 via-night-950/15 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-night-950/60 via-transparent to-night-950/30" />

      <motion.div
        style={{ y: yContent, opacity }}
        className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-28 sm:px-8"
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center gap-3 text-cream/80"
        >
          <span className="grid h-9 w-9 place-items-center rounded-full bg-cream/10 backdrop-blur-sm">
            <FennecMark className="h-6 w-6" innerColor="#e7b04b" detailColor="#0e131b" />
          </span>
          <span className="text-xs font-semibold uppercase tracking-[0.32em]">
            Vulpes zerda · Sahara algérien
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 max-w-4xl font-display text-[3.5rem] font-semibold leading-[0.92] tracking-tight text-cream sm:text-8xl lg:text-[9.5rem]"
        >
          Le Fennec
          <span className="mt-2 block font-display text-2xl font-normal italic tracking-normal text-gold sm:text-4xl">
            le renard du désert
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 max-w-xl text-pretty text-lg leading-relaxed text-cream/75"
        >
          Plus petit canidé du monde, le fennec orchestre toute sa vie autour
          de la fraîcheur nocturne du Sahara. De ses oreilles prodigieuses à sa
          place dans l&apos;imaginaire algérien, partons sur ses pistes de sable.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center"
        >
          <Link
            href="/regions"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-cream px-7 py-3.5 text-sm font-semibold text-night-900 transition hover:bg-gold"
          >
            Explorer le désert
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
          <Link
            href="/anatomie"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-cream/30 px-7 py-3.5 text-sm font-semibold text-cream backdrop-blur-sm transition hover:border-cream/60 hover:bg-cream/10"
          >
            Découvrir l&apos;animal
          </Link>
        </motion.div>

        {/* Bande de repères */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="mt-16 flex flex-wrap items-center gap-x-10 gap-y-4 border-t border-cream/15 pt-6 text-cream/70"
        >
          {[
            ["≈ 1 kg", "Poids"],
            ["15 cm", "Oreilles"],
            ["10 ans", "Longévité"],
            ["Nocturne", "Activité"],
          ].map(([value, label]) => (
            <div key={label}>
              <div className="font-display text-2xl font-semibold text-cream">{value}</div>
              <div className="text-[11px] uppercase tracking-[0.2em] text-cream/50">{label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Indicateur de défilement */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 1 }}
        className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-cream/60"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Descendre</span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
        >
          <ChevronDown className="h-4 w-4" />
        </motion.span>
      </motion.div>
    </section>
  );
}
