import Link from "next/link";
import { ArrowRight, ShieldAlert, Sprout } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { DuneDivider } from "@/components/DuneScene";

const THREATS = [
  "Capture et trafic pour le commerce d'animaux",
  "Dégradation de l'habitat par l'urbanisation",
  "Mortalité routière nocturne sur les axes sahariens",
];

const EFFORTS = [
  "Protection juridique par décret exécutif",
  "Parcs nationaux de l'Ahaggar et du Tassili",
  "Inscription CITES encadrant le commerce international",
];

const BADGES = [
  { label: "UICN", value: "LC" },
  { label: "CITES", value: "Annexe II" },
  { label: "Algérie", value: "Protégé" },
];

export function ConservationSnapshot() {
  return (
    <section className="relative">
      <DuneDivider variant="night" className="text-night-950" />
      <div className="relative overflow-hidden bg-night-950 py-28 text-cream sm:py-36">
        <div className="grain absolute inset-0 opacity-[0.07]" />
        {/* Lueur */}
        <div className="pointer-events-none absolute -left-20 top-1/3 h-72 w-72 rounded-full bg-terracotta-600/20 blur-3xl" />
        <div className="pointer-events-none absolute -right-16 bottom-10 h-64 w-64 rounded-full bg-gold/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 sm:px-8">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
            {/* Intro + badges */}
            <div className="lg:col-span-5">
              <Reveal>
                <div className="flex items-center gap-3">
                  <span className="h-px w-8 bg-gold" />
                  <span className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">
                    Conservation
                  </span>
                </div>
                <h2 className="mt-5 font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl">
                  Un emblème
                  <br />
                  à protéger.
                </h2>
                <p className="mt-5 text-pretty text-lg leading-relaxed text-cream/60">
                  Classé « Préoccupation mineure » à l&apos;échelle mondiale,
                  le fennec n&apos;en reste pas moins menacé localement par le
                  trafic et la dégradation de son habitat saharien.
                </p>
              </Reveal>

              <Reveal delay={140}>
                <div className="mt-10 flex flex-wrap gap-3">
                  {BADGES.map((b) => (
                    <div
                      key={b.label}
                      className="rounded-2xl border border-cream/15 bg-cream/5 px-5 py-3 backdrop-blur-sm"
                    >
                      <div className="text-[10px] uppercase tracking-[0.22em] text-cream/40">
                        {b.label}
                      </div>
                      <div className="font-display text-lg font-semibold text-cream">
                        {b.value}
                      </div>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>

            {/* Menaces & efforts */}
            <div className="grid gap-8 sm:grid-cols-2 lg:col-span-7">
              <Reveal delay={100}>
                <div className="rounded-3xl border border-cream/10 bg-cream/[0.03] p-7">
                  <div className="flex items-center gap-2.5 text-terracotta-300">
                    <ShieldAlert className="h-5 w-5" />
                    <span className="text-xs font-semibold uppercase tracking-[0.2em]">
                      Menaces
                    </span>
                  </div>
                  <ul className="mt-5 space-y-3.5">
                    {THREATS.map((t) => (
                      <li
                        key={t}
                        className="flex gap-3 text-pretty text-sm leading-relaxed text-cream/70"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-terracotta-400" />
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              <Reveal delay={200}>
                <div className="rounded-3xl border border-cream/10 bg-cream/[0.03] p-7">
                  <div className="flex items-center gap-2.5 text-gold">
                    <Sprout className="h-5 w-5" />
                    <span className="text-xs font-semibold uppercase tracking-[0.2em]">
                      Efforts
                    </span>
                  </div>
                  <ul className="mt-5 space-y-3.5">
                    {EFFORTS.map((e) => (
                      <li
                        key={e}
                        className="flex gap-3 text-pretty text-sm leading-relaxed text-cream/70"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                        {e}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>

          <Reveal delay={120}>
            <Link
              href="/conservation"
              className="group mt-12 inline-flex items-center gap-2 rounded-full bg-cream px-6 py-3 text-sm font-semibold text-night-900 transition hover:bg-gold"
            >
              Lire le dossier conservation
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
