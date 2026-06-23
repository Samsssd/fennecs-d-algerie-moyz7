"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { AnatomyFeature } from "@/lib/content";

/**
 * Explorateur interactif des caractéristiques anatomiques.
 * Navigation par onglets latéraux + synchro avec l'ancre URL (#oreilles…).
 */
export function FeatureExplorer({ features }: { features: AnatomyFeature[] }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  // Synchronisation avec le hash de l'URL (#oreilles, #fourrure…)
  useEffect(() => {
    const id = window.location.hash.replace("#", "");
    const idx = features.findIndex((f) => f.id === id);
    if (idx >= 0) setActive(idx);
  }, [features]);

  const scrollTo = (idx: number) => {
    setActive(idx);
    const el = refs.current[idx];
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 120;
      window.scrollTo({ top, behavior: "smooth" });
    }
    history.replaceState(null, "", `#${features[idx].id}`);
  };

  const current = features[active];

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
      {/* Navigation latérale */}
      <div className="lg:col-span-4">
        <div className="lg:sticky lg:top-28">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-sand-500">
            Caractéristiques
          </p>
          <ul className="mt-6 space-y-1">
            {features.map((f, i) => {
              const isActive = i === active;
              return (
                <li key={f.id} ref={(el) => { refs.current[i] = el; }}>
                  <button
                    onClick={() => scrollTo(i)}
                    className={`group flex w-full items-center gap-4 rounded-2xl px-4 py-4 text-left transition-colors ${
                      isActive
                        ? "bg-night-900 text-cream"
                        : "text-sand-700 hover:bg-sand-100"
                    }`}
                  >
                    <span
                      className={`font-mono text-sm transition-colors ${
                        isActive ? "text-gold" : "text-sand-400"
                      }`}
                    >
                      0{i + 1}
                    </span>
                    <span className="flex-1">
                      <span className="block font-display text-lg font-semibold">
                        {f.title}
                      </span>
                      <span
                        className={`block text-xs ${
                          isActive ? "text-cream/55" : "text-sand-500"
                        }`}
                      >
                        {f.subtitle}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* Panneau de détail */}
      <div className="lg:col-span-8">
        <AnimatePresence mode="wait">
          <motion.article
            key={current.id}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden rounded-[2rem] border border-sand-200 bg-sand-50 p-8 sm:p-12"
          >
            <span className="pointer-events-none absolute -right-6 -top-10 select-none font-display text-[10rem] font-semibold leading-none text-sand-100">
              0{active + 1}
            </span>

            <div className="relative">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-terracotta-600">
                {current.subtitle}
              </p>
              <h3 className="mt-3 font-display text-4xl font-semibold text-sand-900 sm:text-5xl">
                {current.title}
              </h3>

              <p className="mt-6 text-pretty text-lg leading-relaxed text-sand-700">
                {current.description}
              </p>
              <p className="mt-5 text-pretty leading-relaxed text-sand-600">
                {current.detail}
              </p>

              <dl className="mt-10 grid gap-4 sm:grid-cols-3">
                {current.stats.map((s) => (
                  <div
                    key={s.label}
                    className="rounded-2xl border border-sand-200 bg-cream p-5"
                  >
                    <dt className="text-[11px] font-medium uppercase tracking-[0.2em] text-sand-500">
                      {s.label}
                    </dt>
                    <dd className="mt-2 font-display text-lg font-semibold text-sand-900">
                      {s.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </motion.article>
        </AnimatePresence>
      </div>
    </div>
  );
}
