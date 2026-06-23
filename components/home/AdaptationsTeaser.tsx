import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal, RevealGroup, RevealItem } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

const ADAPTATIONS = [
  {
    n: "01",
    title: "Oreilles radars",
    line: "Jusqu&apos;à 15 cm pour chasser dans le noir et dissiper la chaleur.",
    href: "/anatomie#oreilles",
  },
  {
    n: "02",
    title: "Fourrure bouclier",
    line: "Un pelage sable-crème qui isole du soleil comme du froid.",
    href: "/anatomie#fourrure",
  },
  {
    n: "03",
    title: "Pattes veloutées",
    line: "Des coussinets velus pour fouler le sable sans bruit ni brûlure.",
    href: "/anatomie#pattes",
  },
  {
    n: "04",
    title: "Vie sans eau",
    line: "Des reins ultra-concentrants : l&apos;humidité vient des proies.",
    href: "/anatomie#thermoregulation",
  },
];

export function AdaptationsTeaser() {
  return (
    <section className="relative overflow-hidden bg-sand-50 py-28 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Adaptations"
            title={
              <>
                Quatre prodiges
                <br />
                d&apos;ingénierie.
              </>
            }
            intro="Comment un animal d&apos;un kilo survit-il là où le sable dépasse les 70 °C ? Le fennec a quatre réponses."
            className="max-w-xl"
          />
          <Reveal delay={120}>
            <Link
              href="/anatomie"
              className="group inline-flex items-center gap-2 rounded-full border border-sand-300 bg-cream px-5 py-2.5 text-sm font-semibold text-sand-800 transition hover:border-terracotta-400 hover:text-terracotta-600"
            >
              Anatomie complète
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </Reveal>
        </div>

        <RevealGroup className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ADAPTATIONS.map((a) => (
            <RevealItem key={a.n}>
              <Link
                href={a.href}
                className="group flex h-full flex-col justify-between rounded-3xl border border-sand-200 bg-cream p-6 transition-all duration-500 hover:-translate-y-1.5 hover:border-terracotta-300 hover:shadow-[0_24px_50px_-28px_rgba(192,98,60,0.45)]"
              >
                <div>
                  <span className="font-display text-5xl font-semibold text-sand-200 transition-colors duration-500 group-hover:text-terracotta-400">
                    {a.n}
                  </span>
                  <h3 className="mt-4 font-display text-xl font-semibold text-sand-900">
                    {a.title}
                  </h3>
                  <p
                    className="mt-2 text-pretty text-sm leading-relaxed text-sand-600"
                    dangerouslySetInnerHTML={{ __html: a.line }}
                  />
                </div>
                <span className="mt-6 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.18em] text-terracotta-600">
                  Détails
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
