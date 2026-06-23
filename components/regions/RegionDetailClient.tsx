"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, MapPin, Mountain, Sprout, Sparkles } from "lucide-react";
import { useAsync } from "@/lib/use-content";
import { getRegion, REGIONS, type Region } from "@/lib/content";
import { LoadingState, ErrorState, EmptyState } from "@/components/StateViews";
import { Reveal } from "@/components/Reveal";
import { DuneScene } from "@/components/DuneScene";

const ACCENT_VARIANT: Record<Region["accent"], "dawn" | "day" | "dusk"> = {
  dawn: "dawn",
  day: "day",
  dusk: "dusk",
};

export function RegionDetailClient({ id }: { id: string }) {
  const { data, status, error } = useAsync<Region | null>(() => getRegion(id), [id]);

  if (status === "loading")
    return <LoadingState label="Région" />;
  if (status === "error")
    return <ErrorState message={error ?? undefined} onRetry={() => getRegion(id)} />;
  if (status === "empty" || !data)
    return (
      <div className="relative min-h-screen">
        <DuneScene variant="night" stars />
        <div className="absolute inset-0 bg-night-950/50" />
        <div className="relative z-10 flex min-h-screen items-center justify-center px-6">
          <div className="max-w-md text-center text-cream">
            <EmptyState
              title="Région introuvable"
              message="Ce territoire n'existe pas dans notre cartographie du Sahara algérien."
            />
            <Link
              href="/regions"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-cream px-6 py-3 text-sm font-semibold text-night-900 transition hover:bg-gold"
            >
              <ArrowLeft className="h-4 w-4" />
              Retour aux régions
            </Link>
          </div>
        </div>
      </div>
    );

  const variant = ACCENT_VARIANT[data.accent];
  const dark = variant === "dusk";

  // Région suivante (boucle)
  const idx = REGIONS.findIndex((r) => r.id === data.id);
  const next = REGIONS[(idx + 1) % REGIONS.length];

  const FACTS = [
    { icon: MapPin, label: "Situation", value: data.location },
    { icon: Mountain, label: "Superficie", value: data.area },
    { icon: Sparkles, label: "Climat", value: data.climate },
  ];

  return (
    <>
      {/* Hero de la région */}
      <section className="relative flex min-h-[72vh] items-end overflow-hidden pt-28">
        <DuneScene variant={variant} />
        <div className={`absolute inset-0 ${dark ? "bg-night-950/40" : "bg-cream/15"}`} />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-16 sm:px-8 sm:pb-20">
          <Reveal>
            <Link
              href="/regions"
              className={`group inline-flex items-center gap-2 text-sm font-medium transition-colors ${
                dark ? "text-cream/70 hover:text-cream" : "text-sand-600 hover:text-sand-900"
              }`}
            >
              <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
              Toutes les régions
            </Link>

            <p
              className={`mt-8 text-sm italic ${
                dark ? "text-cream/70" : "text-terracotta-600"
              }`}
            >
              {data.tagline}
            </p>
            <h1
              className={`mt-2 font-display text-5xl font-semibold leading-[0.98] tracking-tight sm:text-7xl ${
                dark ? "text-cream" : "text-sand-900"
              }`}
            >
              {data.name}
            </h1>
          </Reveal>
        </div>
      </section>

      {/* Faits clés */}
      <section className="relative bg-cream py-12">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="grid gap-px overflow-hidden rounded-3xl border border-sand-200 bg-sand-200 sm:grid-cols-3">
            {FACTS.map((f, i) => {
              const Icon = f.icon;
              return (
                <Reveal key={f.label} delay={i * 80}>
                  <div className="flex items-center gap-4 bg-cream p-6">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-sand-100 text-terracotta-600">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <dt className="text-[11px] font-medium uppercase tracking-[0.18em] text-sand-500">
                        {f.label}
                      </dt>
                      <dd className="mt-0.5 font-display text-lg font-semibold text-sand-900">
                        {f.value}
                      </dd>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Paysage & végétation */}
      <section className="relative bg-cream pb-24 pt-12 sm:pb-32">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <Reveal>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-terracotta-600">
                  Géographie
                </p>
                <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-sand-900 sm:text-4xl">
                  Un paysage façonné par l'extrême
                </h2>
                <p className="mt-6 text-pretty text-lg leading-relaxed text-sand-700">
                  {data.landscape}
                </p>
                <p className="mt-5 text-pretty leading-relaxed text-sand-600">
                  {data.vegetation}
                </p>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <Reveal delay={120}>
                <div className="rounded-[2rem] border border-sand-200 bg-sand-50 p-7">
                  <div className="flex items-center gap-2.5 text-terracotta-600">
                    <Sprout className="h-5 w-5" />
                    <span className="text-xs font-semibold uppercase tracking-[0.2em]">
                      Présence du fennec
                    </span>
                  </div>
                  <p className="mt-4 text-pretty leading-relaxed text-sand-700">
                    {data.fennecPresence}
                  </p>
                  <div className="mt-6 rounded-2xl bg-cream p-5">
                    <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-sand-500">
                      Pluviométrie
                    </p>
                    <p className="mt-1 font-display text-2xl font-semibold text-sand-900">
                      {data.rainfall}
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Points forts */}
      <section className="relative bg-sand-50 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-terracotta-600">
              Points forts
            </p>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-sand-900 sm:text-4xl">
              Ce qui rend ce territoire unique
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-3">
            {data.highlights.map((h, i) => (
              <Reveal key={h} delay={i * 90}>
                <div className="flex h-full flex-col rounded-3xl border border-sand-200 bg-cream p-7">
                  <span className="font-display text-4xl font-semibold text-sand-200">
                    0{i + 1}
                  </span>
                  <p className="mt-4 text-pretty leading-relaxed text-sand-700">{h}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Navigation vers la région suivante */}
      <section className="relative overflow-hidden bg-night-950 py-20 text-cream">
        <div className="grain absolute inset-0 opacity-[0.07]" />
        <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 sm:px-8 md:flex-row md:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
              Territoire suivant
            </p>
            <h3 className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              {next.name}
            </h3>
            <p className="mt-1 text-sm italic text-cream/60">{next.tagline}</p>
          </div>
          <Link
            href={`/regions/${next.id}`}
            className="group inline-flex items-center gap-2 rounded-full bg-cream px-6 py-3 text-sm font-semibold text-night-900 transition hover:bg-gold"
          >
            Découvrir {next.name}
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </section>
    </>
  );
}
