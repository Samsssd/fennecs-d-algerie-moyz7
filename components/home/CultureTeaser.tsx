import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { FennecMark } from "@/components/FennecMark";

const ENTRIES = [
  { tag: "Contes", title: "Le rusé du désert" },
  { tag: "Symbole", title: "L'esprit du Sahara" },
  { tag: "Football", title: "Les Fennecs" },
  { tag: "Art rupestre", title: "Gravé dans la pierre" },
];

export function CultureTeaser() {
  return (
    <section className="relative overflow-hidden bg-terracotta-500 py-28 text-cream sm:py-36">
      <div className="grain absolute inset-0 opacity-[0.08]" />
      <FennecMark className="pointer-events-none absolute -left-10 top-1/2 h-72 w-72 -translate-y-1/2 text-cream/10" />

      <div className="relative mx-auto max-w-7xl px-6 sm:px-8">
        <Reveal className="max-w-3xl">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-cream/60" />
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-cream/80">
              Culture &amp; mythes
            </span>
          </div>
          <blockquote className="mt-6 font-display text-3xl font-medium italic leading-snug sm:text-[2.75rem] sm:leading-[1.1]">
            « Du conte au stade, de la roche gravée au timbre, le fennec
            traverse la culture algérienne comme un fil discret mais tenace —
            l&apos;empreinte vive du désert. »
          </blockquote>
        </Reveal>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ENTRIES.map((e, i) => (
            <Reveal key={e.title} delay={i * 90}>
              <div className="rounded-2xl border border-cream/25 bg-cream/10 p-6 backdrop-blur-sm transition-colors duration-300 hover:bg-cream/20">
                <div className="text-[10px] font-semibold uppercase tracking-[0.25em] text-cream/70">
                  {e.tag}
                </div>
                <div className="mt-2 font-display text-xl font-semibold">
                  {e.title}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <Link
            href="/culture"
            className="group mt-12 inline-flex items-center gap-2 rounded-full bg-night-900 px-6 py-3 text-sm font-semibold text-cream transition hover:bg-night-800"
          >
            Explorer la culture
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
