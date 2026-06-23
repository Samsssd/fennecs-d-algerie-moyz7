import type { ReactNode } from "react";
import { DuneScene } from "@/components/DuneScene";
import { Reveal } from "@/components/Reveal";

type Variant = "dawn" | "day" | "dusk" | "night";

/**
 * En-tête immersif réutilisable pour les pages internes : scène de dunes,
 * fil d'ariane, titre éditorial et chapô.
 */
export function PageHero({
  eyebrow,
  title,
  intro,
  variant = "day",
  kicker,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: string;
  variant?: Variant;
  kicker?: string;
  children?: ReactNode;
}) {
  const dark = variant === "night" || variant === "dusk";
  return (
    <section className="relative flex min-h-[68vh] items-end overflow-hidden pt-28">
      <DuneScene variant={variant} />
      <div
        className={`absolute inset-0 ${
          dark ? "bg-night-950/35" : "bg-cream/20"
        }`}
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-16 sm:px-8 sm:pb-20">
        <Reveal>
          <div
            className={`flex items-center gap-3 ${
              dark ? "text-cream/70" : "text-sand-600"
            }`}
          >
            <span
              className={`h-px w-8 ${
                dark ? "bg-gold" : "bg-terracotta-500"
              }`}
            />
            <span className="text-xs font-semibold uppercase tracking-[0.3em]">
              {eyebrow}
            </span>
          </div>

          {kicker && (
            <p
              className={`mt-6 font-mono text-xs uppercase tracking-[0.25em] ${
                dark ? "text-gold/80" : "text-terracotta-600"
              }`}
            >
              {kicker}
            </p>
          )}

          <h1
            className={`mt-3 max-w-4xl font-display text-5xl font-semibold leading-[0.98] tracking-tight sm:text-7xl ${
              dark ? "text-cream" : "text-sand-900"
            }`}
          >
            {title}
          </h1>

          {intro && (
            <p
              className={`mt-7 max-w-2xl text-pretty text-lg leading-relaxed ${
                dark ? "text-cream/65" : "text-sand-700"
              }`}
            >
              {intro}
            </p>
          )}

          {children}
        </Reveal>
      </div>
    </section>
  );
}
