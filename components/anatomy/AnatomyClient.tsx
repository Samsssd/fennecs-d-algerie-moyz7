"use client";

import { useAsync } from "@/lib/use-content";
import { getAnatomyData, type AnatomyData } from "@/lib/content";
import { LoadingState, ErrorState, EmptyState } from "@/components/StateViews";
import { PageHero } from "@/components/PageHero";
import { FeatureExplorer } from "@/components/anatomy/FeatureExplorer";
import { Reveal } from "@/components/Reveal";
import { DuneDivider } from "@/components/DuneScene";

export function AnatomyClient() {
  const { data, status, error } = useAsync<AnatomyData>(() => getAnatomyData());

  if (status === "loading") return <LoadingState label="Anatomie" />;
  if (status === "error")
    return (
      <ErrorState message={error ?? undefined} onRetry={() => getAnatomyData()} />
    );
  if (status === "empty" || !data)
    return (
      <EmptyState
        title="Aucune donnée anatomique"
        message="Les fiches anatomiques ne sont pas disponibles pour le moment."
      />
    );

  return (
    <>
      <PageHero
        variant="day"
        eyebrow="Anatomie"
        kicker="Vulpes zerda · Adaptations"
        title={
          <>
            L&apos;ingénierie
            <br />
            du désert.
          </>
        }
        intro={data.intro}
      />

      {/* Explorateur de caractéristiques */}
      <section className="relative bg-cream py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <Reveal>
            <h2 className="max-w-2xl font-display text-3xl font-semibold tracking-tight text-sand-900 sm:text-4xl">
              Quatre adaptations, un seul génie de survie.
            </h2>
          </Reveal>
          <div className="mt-14">
            <FeatureExplorer features={data.features} />
          </div>
        </div>
      </section>

      <DuneDivider variant="day" className="text-sand-200" />

      {/* Mesures vitales */}
      <section className="relative bg-sand-50 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <Reveal>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-terracotta-600">
                  Mensurations
                </p>
                <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight text-sand-900">
                  Tout petit,
                  <br />
                  tout muscle.
                </h2>
                <p className="mt-6 text-pretty leading-relaxed text-sand-600">
                  Le fennec détient le record du plus petit canidé du monde. Sa
                  silhouette légère est un compromis parfait entre discrétion,
                  vitesse et économie d&apos;énergie dans la fournaise
                  saharienne.
                </p>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <dl className="grid gap-px overflow-hidden rounded-3xl border border-sand-200 bg-sand-200 sm:grid-cols-2">
                {data.vitals.map((v, i) => (
                  <Reveal key={v.label} delay={i * 70}>
                    <div className="flex h-full flex-col justify-between bg-cream p-7">
                      <dt className="text-xs font-medium uppercase tracking-[0.2em] text-sand-500">
                        {v.label}
                      </dt>
                      <dd className="mt-6 font-display text-2xl font-semibold text-sand-900">
                        {v.value}
                      </dd>
                    </div>
                  </Reveal>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
