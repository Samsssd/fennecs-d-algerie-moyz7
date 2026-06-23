import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { DuneScene } from "@/components/DuneScene";
import { Reveal } from "@/components/Reveal";

const LINKS = [
  { href: "/anatomie", label: "Anatomie", desc: "Oreilles, fourrure, thermorégulation" },
  { href: "/comportement", label: "Comportement", desc: "Nuit, meute, chasse et langage" },
  { href: "/regions", label: "Régions", desc: "Grand Erg, Ahaggar, Tassili" },
  { href: "/conservation", label: "Conservation", desc: "Menaces et efforts de protection" },
];

export function ExploreCTA() {
  return (
    <section className="relative flex min-h-[80vh] items-center overflow-hidden">
      <DuneScene variant="night" celestial stars />
      <div className="absolute inset-0 bg-night-950/40" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-28 sm:px-8">
        <Reveal className="max-w-3xl">
          <div className="flex items-center gap-3 text-cream/80">
            <span className="h-px w-8 bg-gold" />
            <span className="text-xs font-semibold uppercase tracking-[0.3em]">
              Poursuivre le voyage
            </span>
          </div>
          <h2 className="mt-5 font-display text-5xl font-semibold leading-[0.95] tracking-tight text-cream sm:text-7xl">
            Sur les pistes
            <br />
            du désert.
          </h2>
          <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-cream/65">
            Quatre chapitres pour comprendre le fennec algérien, de son
            anatomie prodigieuse à sa place dans l&apos;imaginaire.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {LINKS.map((l, i) => (
            <Reveal key={l.href} delay={i * 90}>
              <Link
                href={l.href}
                className="group flex h-full flex-col justify-between rounded-3xl border border-cream/15 bg-cream/[0.04] p-6 backdrop-blur-sm transition-all duration-500 hover:-translate-y-1.5 hover:border-cream/30 hover:bg-cream/[0.08]"
              >
                <div className="flex items-start justify-between">
                  <span className="font-display text-2xl font-semibold text-cream">
                    {l.label}
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-cream/50 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold" />
                </div>
                <p className="mt-8 text-sm text-cream/55">{l.desc}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
