"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { useAsync } from "@/lib/use-content";
import { getRegions, type Region } from "@/lib/content";
import { LoadingState, ErrorState, EmptyState } from "@/components/StateViews";
import { PageHero } from "@/components/PageHero";
import { RegionCard } from "@/components/RegionCard";
import { Reveal, RevealGroup, RevealItem } from "@/components/Reveal";

export function RegionsClient() {
  const { data, status, error } = useAsync<Region[]>(() => getRegions());

  if (status === "loading") return <LoadingState label="Régions" />;
  if (status === "error")
    return <ErrorState message={error ?? undefined} onRetry={() => getRegions()} />;
  if (status === "empty" || !data)
    return (
      <EmptyState
        title="Aucune région répertoriée"
        message="Les territoires sahariens du fennec ne sont pas disponibles pour le moment."
      />
    );

  const [featured, ...rest] = data;

  return (
    <>
      <PageHero
        variant="dawn"
        eyebrow="Régions"
        kicker="Géographie · Sahara algérien"
        title={
          <>
            Trois déserts,
            <br />
            un même fantôme.
          </>
        }
        intro="Du Grand Erg Oriental aux plateaux du Tassili, le fennec parcourt les paysages les plus extrêmes d'Algérie. Chaque territoire impose sa propre géographie — sable, roche, altitude — et sa propre façon de survivre."
      />

      {/* Région vedette */}
      <section className="relative bg-cream py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <Reveal>
            <div className="overflow-hidden rounded-[2.5rem] border border-sand-200 bg-sand-50 shadow-[0_40px_80px_-50px_rgba(77,48,25,0.5)]">
              <div className="grid lg:grid-cols-2">
                {/* Panneau visuel */}
                <div className="relative min-h-[320px] overflow-hidden bg-gradient-to-br from-[#fbe4c4] via-[#f1bd8f] to-[#dc9166]">
                  <div className="grain absolute inset-0 opacity-10" />
                  <svg
                    viewBox="0 0 600 400"
                    preserveAspectRatio="none"
                    className="absolute inset-x-0 bottom-0 h-2/3 w-full"
                    aria-hidden="true"
                  >
                    <path
                      d="M0,220 C150,160 300,240 450,200 C520,180 560,220 600,200 L600,400 L0,400 Z"
                      fill="rgba(0,0,0,0.12)"
                    />
                    <path
                      d="M0,280 C120,230 280,300 420,270 C500,254 560,290 600,278 L600,400 L0,400 Z"
                      fill="rgba(0,0,0,0.2)"
                    />
                  </svg>
                  <div className="absolute left-7 top-7">
                    <span className="rounded-full bg-night-900/85 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-cream backdrop-blur-sm">
                      Région vedette
                    </span>
                  </div>
                  <h2 className="absolute bottom-7 left-7 right-7 font-display text-4xl font-semibold leading-tight tracking-tight text-sand-900 sm:text-5xl">
                    {featured.name}
                  </h2>
                </div>

                {/* Panneau contenu */}
                <div className="flex flex-col justify-between p-8 sm:p-12">
                  <div>
                    <p className="text-sm italic text-terracotta-600">
                      {featured.tagline}
                    </p>
                    <p className="mt-5 text-pretty text-lg leading-relaxed text-sand-700">
                      {featured.landscape}
                    </p>
                    <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-sand-200 bg-sand-200">
                      {[
                        { k: "Superficie", v: featured.area },
                        { k: "Situation", v: featured.location },
                        { k: "Climat", v: featured.climate },
                        { k: "Pluviométrie", v: featured.rainfall },
                      ].map((item) => (
                        <div key={item.k} className="bg-cream p-4">
                          <dt className="text-[10px] font-medium uppercase tracking-[0.18em] text-sand-500">
                            {item.k}
                          </dt>
                          <dd className="mt-1 text-sm font-semibold text-sand-800">
                            {item.v}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                  <Link
                    href={`/regions/${featured.id}`}
                    className="group mt-8 inline-flex items-center gap-2 self-start rounded-full bg-night-900 px-6 py-3 text-sm font-semibold text-cream transition hover:bg-night-800"
                  >
                    Explorer {featured.name}
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Autres régions */}
      <section className="relative bg-sand-50 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-terracotta-500" />
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-terracotta-600">
                Autres territoires
              </span>
            </div>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-sand-900 sm:text-4xl">
              Au-delà des dunes
            </h2>
          </Reveal>

          <RevealGroup className="mt-12 grid gap-6 md:grid-cols-2">
            {rest.map((region, i) => (
              <RevealItem key={region.id}>
                <RegionCard region={region} index={i} />
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Bandeau comparatif */}
      <section className="relative bg-night-950 py-24 text-cream sm:py-28">
        <div className="grain absolute inset-0 opacity-[0.07]" />
        <div className="relative mx-auto max-w-7xl px-6 sm:px-8">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">
              Vue d'ensemble
            </p>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Comparatif des trois territoires
            </h2>
          </Reveal>

          <Reveal delay={120}>
            <div className="mt-10 overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-cream/15">
                    <th className="py-4 pr-6 font-medium text-cream/50">Territoire</th>
                    <th className="py-4 px-6 font-medium text-cream/50">Superficie</th>
                    <th className="py-4 px-6 font-medium text-cream/50">Climat</th>
                    <th className="py-4 px-6 font-medium text-cream/50">Pluviométrie</th>
                    <th className="py-4 pl-6 font-medium text-cream/50" />
                  </tr>
                </thead>
                <tbody>
                  {data.map((r) => (
                    <tr
                      key={r.id}
                      className="border-b border-cream/10 transition-colors hover:bg-cream/[0.03]"
                    >
                      <td className="py-5 pr-6">
                        <div className="font-display text-lg font-semibold text-cream">
                          {r.name}
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-cream/45">
                          <MapPin className="h-3 w-3" />
                          {r.location}
                        </div>
                      </td>
                      <td className="py-5 px-6 text-cream/70">{r.area}</td>
                      <td className="py-5 px-6 text-cream/70">{r.climate}</td>
                      <td className="py-5 px-6 text-cream/70">{r.rainfall}</td>
                      <td className="py-5 pl-6 text-right">
                        <Link
                          href={`/regions/${r.id}`}
                          className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.15em] text-gold transition-colors hover:text-cream"
                        >
                          Fiche
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
