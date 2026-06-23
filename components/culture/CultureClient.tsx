"use client";

import { Quote } from "lucide-react";
import { useAsync } from "@/lib/use-content";
import { getCultureData, type CultureData } from "@/lib/content";
import { LoadingState, ErrorState, EmptyState } from "@/components/StateViews";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { DuneDivider } from "@/components/DuneScene";
import { FennecMark } from "@/components/FennecMark";

export function CultureClient() {
  const { data, status, error } = useAsync<CultureData>(() => getCultureData());

  if (status === "loading") return <LoadingState label="Culture" />;
  if (status === "error")
    return <ErrorState message={error ?? undefined} onRetry={() => getCultureData()} />;
  if (status === "empty" || !data)
    return (
      <EmptyState
        title="Aucune entrée culturelle"
        message="Les récits culturels liés au fennec ne sont pas disponibles pour le moment."
      />
    );

  return (
    <>
      <PageHero
        variant="night"
        eyebrow="Mythes & culture"
        kicker="Imaginaire · Algérie & Sahara"
        title={
          <>
            Le fennec
            <br />
            dans l&apos;imaginaire.
          </>
        }
        intro={data.intro}
      />

      {/* Entrée éditoriale vedette (première) */}
      <section className="relative bg-night-950 py-24 text-cream sm:py-32">
        <div className="grain absolute inset-0 opacity-[0.07]" />
        <FennecMark className="pointer-events-none absolute -right-10 top-10 h-72 w-72 text-cream/[0.04]" />

        <div className="relative mx-auto max-w-5xl px-6 sm:px-8">
          {data.entries[0] && (
            <Reveal>
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-gold">
                {data.entries[0].category}
              </span>
              <h2 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
                {data.entries[0].title}
              </h2>
              <p className="mt-8 text-pretty text-xl leading-relaxed text-cream/70">
                {data.entries[0].body}
              </p>
              {data.entries[0].quote && (
                <figure className="mt-10 border-l-2 border-gold pl-6">
                  <Quote className="h-6 w-6 text-gold/60" />
                  <blockquote className="mt-3 font-display text-2xl font-medium italic leading-snug sm:text-3xl">
                    {data.entries[0].quote}
                  </blockquote>
                </figure>
              )}
            </Reveal>
          )}
        </div>
      </section>

      <DuneDivider variant="night" flip className="text-night-950" />

      {/* Entrées suivantes — rythme éditorial alterné */}
      <section className="relative bg-cream py-24 sm:py-32">
        <div className="mx-auto max-w-7xl space-y-20 px-6 sm:px-8 sm:space-y-28">
          {data.entries.slice(1).map((entry, i) => {
            const reversed = i % 2 === 1;
            return (
              <Reveal key={entry.id}>
                <article className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
                  {/* Index visuel */}
                  <div className={`lg:col-span-5 ${reversed ? "lg:order-2" : ""}`}>
                    <div
                      className={`relative aspect-[5/4] overflow-hidden rounded-[2rem] border border-sand-200 ${
                        i % 3 === 0
                          ? "bg-gradient-to-br from-terracotta-500 to-terracotta-700"
                          : i % 3 === 1
                          ? "bg-gradient-to-br from-sand-500 to-sand-700"
                          : "bg-gradient-to-br from-night-800 to-night-950"
                      }`}
                    >
                      <div className="grain absolute inset-0 opacity-10" />
                      <span className="pointer-events-none absolute inset-0 grid place-items-center font-display text-[9rem] font-semibold leading-none text-cream/15">
                        0{i + 2}
                      </span>
                      <div className="absolute bottom-0 left-0 p-7">
                        <span className="rounded-full bg-cream/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-cream backdrop-blur-sm">
                          {entry.category}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Texte */}
                  <div className={`lg:col-span-7 ${reversed ? "lg:order-1" : ""}`}>
                    <span className="font-mono text-sm text-terracotta-600">
                      0{i + 2} — {entry.category}
                    </span>
                    <h3 className="mt-2 font-display text-3xl font-semibold tracking-tight text-sand-900 sm:text-4xl">
                      {entry.title}
                    </h3>
                    <p className="mt-5 text-pretty text-lg leading-relaxed text-sand-700">
                      {entry.body}
                    </p>
                    {entry.quote && (
                      <blockquote className="mt-6 border-l-2 border-terracotta-500 pl-5 font-display text-xl font-medium italic leading-snug text-sand-900">
                        {entry.quote}
                      </blockquote>
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Clôture éditoriale */}
      <section className="relative overflow-hidden bg-terracotta-500 py-24 text-cream sm:py-32">
        <div className="grain absolute inset-0 opacity-[0.08]" />
        <FennecMark className="pointer-events-none absolute -left-12 bottom-0 h-80 w-80 text-cream/10" />
        <div className="relative mx-auto max-w-4xl px-6 text-center sm:px-8">
          <Reveal>
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-cream/70">
              Épilogue
            </span>
            <p className="mt-6 font-display text-3xl font-medium italic leading-snug sm:text-[2.5rem] sm:leading-[1.15]">
              {data.closing}
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
