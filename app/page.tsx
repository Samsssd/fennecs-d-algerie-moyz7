import { Hero } from "@/components/home/Hero";
import { Portrait } from "@/components/home/Portrait";
import { AdaptationsTeaser } from "@/components/home/AdaptationsTeaser";
import { ConservationSnapshot } from "@/components/home/ConservationSnapshot";
import { CultureTeaser } from "@/components/home/CultureTeaser";
import { ExploreCTA } from "@/components/home/ExploreCTA";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal, RevealGroup, RevealItem } from "@/components/Reveal";
import { REGIONS } from "@/lib/content";
import { RegionCard } from "@/components/RegionCard";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <>
      <Hero />

      <Portrait />

      <AdaptationsTeaser />

      {/* Régions feature */}
      <section className="relative overflow-hidden bg-cream py-28 sm:py-36">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="Territoires"
              title={
                <>
                  Trois déserts,
                  <br />
                  un seul animal.
                </>
              }
              intro="Le fennec arpente les ergs de sable, les hauts plateaux volcaniques et les forêts de pierre du Sahara algérien."
              className="max-w-xl"
            />
            <Reveal delay={120}>
              <Link
                href="/regions"
                className="group inline-flex items-center gap-2 rounded-full bg-night-900 px-5 py-2.5 text-sm font-semibold text-cream transition hover:bg-night-800"
              >
                Toutes les régions
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>

          <RevealGroup className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {REGIONS.map((region, i) => (
              <RevealItem key={region.id}>
                <RegionCard region={region} index={i} />
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <ConservationSnapshot />

      <CultureTeaser />

      <ExploreCTA />
    </>
  );
}
