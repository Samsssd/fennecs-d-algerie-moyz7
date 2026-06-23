"use client";

import { ShieldAlert, ShieldCheck, TrendingDown, ScrollText, Globe2, Landmark, Megaphone } from "lucide-react";
import { useAsync } from "@/lib/use-content";
import { getConservationData, type ConservationData, type Threat, type Effort } from "@/lib/content";
import { LoadingState, ErrorState, EmptyState } from "@/components/StateViews";
import { PageHero } from "@/components/PageHero";
import { Reveal, RevealGroup, RevealItem } from "@/components/Reveal";
import { DuneDivider } from "@/components/DuneScene";

const SEVERITY_STYLES: Record<Threat["severity"], { dot: string; chip: string; bar: string }> = {
  Critique: {
    dot: "bg-terracotta-500",
    chip: "bg-terracotta-500/10 text-terracotta-700 border-terracotta-400/30",
    bar: "bg-terracotta-500",
  },
  Élevée: {
    dot: "bg-sand-500",
    chip: "bg-sand-500/10 text-sand-700 border-sand-400/30",
    bar: "bg-sand-500",
  },
  Modérée: {
    dot: "bg-sky",
    chip: "bg-sky/10 text-sky border-sky/30",
    bar: "bg-sky",
  },
};

const SEVERITY_WIDTH: Record<Threat["severity"], string> = {
  Critique: "100%",
  Élevée: "72%",
  Modérée: "44%",
};

const EFFORT_ICONS: Record<string, typeof ScrollText> = {
  decret: ScrollText,
  parcs: Landmark,
  cites: Globe2,
  sensibilisation: Megaphone,
};

const STATUS_ITEMS: { label: string; value: string; icon: typeof ShieldCheck }[] = [
  { label: "UICN", value: "LC", icon: ShieldCheck },
  { label: "CITES", value: "Annexe II", icon: Globe2 },
  { label: "Algérie", value: "Protégé", icon: ScrollText },
  { label: "Tendance", value: "Décroissante", icon: TrendingDown },
];

export function ConservationClient() {
  const { data, status, error } = useAsync<ConservationData>(() => getConservationData());

  if (status === "loading") return <LoadingState label="Conservation" />;
  if (status === "error")
    return <ErrorState message={error ?? undefined} onRetry={() => getConservationData()} />;
  if (status === "empty" || !data)
    return (
      <EmptyState
        title="Aucune donnée de conservation"
        message="Le dossier de conservation n'est pas disponible pour le moment."
      />
    );

  return (
    <>
      <PageHero
        variant="dusk"
        eyebrow="Conservation"
        kicker="Menaces & protection"
        title={
          <>
            Veiller sur
            <br />
            le petit renard.
          </>
        }
        intro={data.intro}
      />

      {/* Tableau de bord du statut */}
      <section className="relative bg-cream py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <Reveal>
            <div className="grid gap-px overflow-hidden rounded-3xl border border-sand-200 bg-sand-200 sm:grid-cols-2 lg:grid-cols-4">
              {STATUS_ITEMS.map((s) => {
                const Icon = s.icon;
                return (
                  <div key={s.label} className="bg-cream p-7">
                    <Icon className="h-6 w-6 text-terracotta-600" />
                    <p className="mt-4 text-[11px] font-medium uppercase tracking-[0.2em] text-sand-500">
                      {s.label}
                    </p>
                    <p className="mt-1 font-display text-2xl font-semibold text-sand-900">
                      {s.value}
                    </p>
                  </div>
                );
              })}
            </div>
          </Reveal>
          <Reveal delay={100}>
            <p className="mt-6 text-pretty text-sm leading-relaxed text-sand-600">
              <span className="font-semibold text-sand-800">Statut détaillé —</span>{" "}
              {data.status.iucn} · {data.status.cites} · {data.status.algeria} ·{" "}
              {data.status.trend}.
            </p>
          </Reveal>
        </div>
      </section>

      <DuneDivider variant="dusk" className="text-night-900" />

      {/* Menaces — barres de sévérité */}
      <section className="relative bg-night-950 py-24 text-cream sm:py-32">
        <div className="grain absolute inset-0 opacity-[0.07]" />
        <div className="pointer-events-none absolute -right-16 top-1/4 h-72 w-72 rounded-full bg-terracotta-600/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 sm:px-8">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-terracotta-400" />
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-terracotta-300">
                Menaces
              </span>
            </div>
            <h2 className="mt-5 max-w-2xl font-display text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
              Quatre pressions
              <br />
              sur l&apos;espèce.
            </h2>
          </Reveal>

          <div className="mt-14 space-y-4">
            {data.threats.map((t, i) => {
              const s = SEVERITY_STYLES[t.severity];
              return (
                <Reveal key={t.id} delay={i * 80}>
                  <article className="rounded-3xl border border-cream/10 bg-cream/[0.03] p-6 transition-colors hover:bg-cream/[0.06] sm:p-8">
                    <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:gap-8">
                      <div className="lg:w-64 lg:shrink-0">
                        <div className="flex items-center gap-3">
                          <ShieldAlert className="h-5 w-5 text-terracotta-300" />
                          <span
                            className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.15em] ${s.chip}`}
                          >
                            {t.severity}
                          </span>
                        </div>
                        <h3 className="mt-3 font-display text-2xl font-semibold text-cream">
                          {t.title}
                        </h3>
                      </div>
                      <p className="flex-1 text-pretty leading-relaxed text-cream/65">
                        {t.description}
                      </p>
                      {/* Barre de sévérité */}
                      <div className="lg:w-40 lg:shrink-0">
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-cream/10">
                          <div
                            className={`h-full rounded-full ${s.bar}`}
                            style={{ width: SEVERITY_WIDTH[t.severity] }}
                          />
                        </div>
                        <p className="mt-2 text-[10px] uppercase tracking-[0.15em] text-cream/35">
                          Niveau de risque
                        </p>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Efforts de conservation */}
      <section className="relative bg-sand-50 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-gold-deep" />
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-deep">
                Efforts
              </span>
            </div>
            <h2 className="mt-5 max-w-2xl font-display text-4xl font-semibold leading-tight tracking-tight text-sand-900 sm:text-5xl">
              Ce qui protège
              <br />
              le fennec.
            </h2>
            <p className="mt-5 max-w-xl text-pretty leading-relaxed text-sand-600">
              Face aux menaces, un cadre de protection se déploie à plusieurs
              échelles — du décret national aux conventions internationales.
            </p>
          </Reveal>

          <RevealGroup className="mt-14 grid gap-6 sm:grid-cols-2">
            {data.efforts.map((e: Effort) => {
              const Icon = EFFORT_ICONS[e.id] ?? ShieldCheck;
              return (
                <RevealItem key={e.id}>
                  <article className="flex h-full flex-col rounded-3xl border border-sand-200 bg-cream p-7 transition-all duration-500 hover:-translate-y-1 hover:border-gold/40 hover:shadow-[0_24px_50px_-28px_rgba(192,138,23,0.4)]">
                    <div className="flex items-center justify-between">
                      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-sand-100 text-gold-deep">
                        <Icon className="h-6 w-6" />
                      </span>
                      <span className="rounded-full bg-sand-100 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.15em] text-sand-600">
                        {e.scope}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-xl font-semibold text-sand-900">
                      {e.title}
                    </h3>
                    <p className="mt-3 text-pretty leading-relaxed text-sand-600">
                      {e.description}
                    </p>
                  </article>
                </RevealItem>
              );
            })}
          </RevealGroup>
        </div>
      </section>
    </>
  );
}
