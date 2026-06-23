"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import type { BehaviorTopic } from "@/lib/content";

const ICONS: Record<string, string> = {
  nocturne: "☾",
  social: "⌂",
  alimentation: "✦",
  communication: "♪",
};

/**
 * Panneau éditorial d'un thème comportemental, avec détails dépliables.
 */
export function TopicPanel({
  topic,
  index,
}: {
  topic: BehaviorTopic;
  index: number;
}) {
  const [open, setOpen] = useState(false);
  const reversed = index % 2 === 1;

  return (
    <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      {/* Visuel stylisé */}
      <motion.div
        initial={{ opacity: 0, x: reversed ? 30 : -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={reversed ? "lg:order-2" : ""}
      >
        <div
          className={`relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-sand-200 ${
            topic.id === "nocturne"
              ? "bg-gradient-to-br from-night-900 to-night-800"
              : topic.id === "social"
              ? "bg-gradient-to-br from-terracotta-500 to-terracotta-700"
              : topic.id === "alimentation"
              ? "bg-gradient-to-br from-sand-500 to-sand-700"
              : "bg-gradient-to-br from-night-700 to-sand-800"
          }`}
        >
          <div className="grain absolute inset-0 opacity-10" />
          <span className="pointer-events-none absolute inset-0 grid place-items-center font-display text-[12rem] leading-none text-cream/15">
            {ICONS[topic.id] ?? "•"}
          </span>
          <div className="absolute bottom-0 left-0 p-8">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-cream/60">
              {topic.time}
            </span>
          </div>
        </div>
      </motion.div>

      {/* Contenu */}
      <motion.div
        initial={{ opacity: 0, x: reversed ? -30 : 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={reversed ? "lg:order-1" : ""}
      >
        <span className="font-mono text-sm text-terracotta-600">
          0{index + 1}
        </span>
        <h3 className="mt-2 font-display text-3xl font-semibold tracking-tight text-sand-900 sm:text-4xl">
          {topic.title}
        </h3>
        <p className="mt-5 text-pretty text-lg leading-relaxed text-sand-700">
          {topic.summary}
        </p>

        <button
          onClick={() => setOpen((v) => !v)}
          className="mt-6 inline-flex items-center gap-2 rounded-full border border-sand-300 bg-cream px-5 py-2.5 text-sm font-semibold text-sand-800 transition hover:border-terracotta-400 hover:text-terracotta-600"
          aria-expanded={open}
        >
          {open ? (
            <Minus className="h-4 w-4" />
          ) : (
            <Plus className="h-4 w-4" />
          )}
          {open ? "Réduire" : "En savoir plus"}
        </button>

        <AnimatePresence initial={false}>
          {open && (
            <motion.ul
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 space-y-3 overflow-hidden"
            >
              {topic.details.map((d, i) => (
                <li
                  key={i}
                  className="flex gap-3 text-pretty leading-relaxed text-sand-600"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-terracotta-500" />
                  {d}
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
