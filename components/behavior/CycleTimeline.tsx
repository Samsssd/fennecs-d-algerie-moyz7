"use client";

import { motion } from "framer-motion";
import { Moon, Sun, Sunrise, Sunset } from "lucide-react";
import type { BehaviorData } from "@/lib/content";

const SEGMENTS = [
  { key: "Aube", icon: Sunrise, color: "var(--color-sand-300)", span: 2 },
  { key: "Jour", icon: Sun, color: "var(--color-sand-400)", span: 10 },
  { key: "Crépuscule", icon: Sunset, color: "var(--color-terracotta-400)", span: 3 },
  { key: "Nuit", icon: Moon, color: "var(--color-night-700)", span: 9 },
];

/**
 * Frise proportionnelle du cycle nycthéméral du fennec.
 * Chaque segment est large selon sa durée réelle (sur 24h).
 */
export function CycleTimeline({ data }: { data: BehaviorData }) {
  const total = SEGMENTS.reduce((s, x) => s + x.span, 0);

  return (
    <div>
      {/* Bande graduée */}
      <div className="relative">
        <div className="flex h-16 overflow-hidden rounded-2xl border border-sand-200 shadow-inner">
          {SEGMENTS.map((seg, i) => {
            const Icon = seg.icon;
            return (
              <motion.div
                key={seg.key}
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex items-center justify-center"
                style={{
                  width: `${(seg.span / total) * 100}%`,
                  background: seg.color,
                }}
              >
                <Icon
                  className={`h-5 w-5 ${
                    seg.key === "Nuit" || seg.key === "Jour"
                      ? "text-cream/90"
                      : "text-night-800/80"
                  }`}
                />
              </motion.div>
            );
          })}
        </div>

        {/* Graduations 0→24h */}
        <div className="mt-2 flex justify-between font-mono text-[10px] uppercase tracking-wider text-sand-400">
          {["00h", "06h", "12h", "18h", "24h"].map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
      </div>

      {/* Légende détaillée */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {data.cycle.map((c, i) => {
          const seg = SEGMENTS.find((s) => s.key === c.phase);
          return (
            <motion.div
              key={c.phase}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="rounded-2xl border border-sand-200 bg-cream p-5"
            >
              <div className="flex items-center gap-2">
                <span
                  className="h-3 w-3 rounded-full"
                  style={{ background: seg?.color }}
                />
                <span className="font-display text-lg font-semibold text-sand-900">
                  {c.phase}
                </span>
              </div>
              <p className="mt-1 font-mono text-xs text-sand-500">{c.time}</p>
              <p className="mt-3 text-pretty text-sm leading-relaxed text-sand-600">
                {c.activity}
              </p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
