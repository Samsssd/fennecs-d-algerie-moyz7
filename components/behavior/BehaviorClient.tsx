"use client";

import { useAsync } from "@/lib/use-content";
import { getBehaviorData, type BehaviorData } from "@/lib/content";
import { LoadingState, ErrorState, EmptyState } from "@/components/StateViews";
import { PageHero } from "@/components/PageHero";
import { CycleTimeline } from "@/components/behavior/CycleTimeline";
import { TopicPanel } from "@/components/behavior/TopicPanel";
import { Reveal } from "@/components/Reveal";
import { DuneDivider } from "@/components/DuneScene";

export function BehaviorClient() {
  const { data, status, error } = useAsync<BehaviorData>(() => getBehaviorData());

  if (status === "loading") return <LoadingState label="Comportement" />;
  if (status === "error")
    return <ErrorState message={error ?? undefined} onRetry={() => getBehaviorData()} />;
  if (status === "empty" || !data)
    return (
      <EmptyState
        title="Aucune donnée comportementale"
        message="Les observations de comportement ne sont pas disponibles pour le moment."
      />
    );

  return (
    <>
      <PageHero
        variant="dusk"
        eyebrow="Comportement"
        kicker="Mode de vie · Sahara algérien"
        title={
          <>
            Une vie
            <br />
            dans l&apos;ombre.
          </>
        }
        intro={data.intro}
      />

      {/* Cycle nycthéméral */}
      <section className="relative bg-cream py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-terracotta-600">
                Rythme
              </p>
              <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-sand-900 sm:text-4xl">
                Vingt-quatre heures
                <br />
                d&apos;un fennec.
              </h2>
              <p className="mt-5 text-pretty leading-relaxed text-sand-600">
                Le désert dicte son horloge. Toute la journée, le fennec dort
                au frais ; dès que le sable refroidit, il devient le maître de
                la nuit.
              </p>
            </div>
          </Reveal>
          <div className="mt-12">
            <CycleTimeline data={data} />
          </div>
        </div>
      </section>

      <DuneDivider variant="dusk" className="text-night-900" />

      {/* Thèmes comportementaux */}
      <section className="relative bg-sand-50 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl space-y-24 px-6 sm:px-8 sm:space-y-32">
          {data.topics.map((topic, i) => (
            <TopicPanel key={topic.id} topic={topic} index={i} />
          ))}
        </div>
      </section>
    </>
  );
}
