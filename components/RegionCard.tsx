import Link from "next/link";
import { ArrowUpRight, MapPin, Thermometer, CloudRain } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import type { Region } from "@/lib/content";

const ACCENT_GRADIENT: Record<Region["accent"], string> = {
  dawn: "from-[#fbe4c4] via-[#f1bd8f] to-[#dc9166]",
  day: "from-[#cfe6ea] via-[#ecdcb6] to-[#f3e6cc]",
  dusk: "from-[#2c3a55] via-[#9c4a2e] to-[#e29874]",
};

const ACCENT_LABEL: Record<Region["accent"], string> = {
  dawn: "Aube",
  day: "Plein jour",
  dusk: "Crépuscule",
};

const ACCENT_TEXT: Record<Region["accent"], string> = {
  dawn: "text-sand-900",
  day: "text-sand-900",
  dusk: "text-cream",
};

export function RegionCard({ region, index = 0 }: { region: Region; index?: number }) {
  return (
    <Reveal delay={index * 90} className="h-full">
      <Link
        href={`/regions/${region.id}`}
        className="group flex h-full flex-col overflow-hidden rounded-3xl border border-sand-200 bg-cream shadow-[0_1px_0_rgba(0,0,0,0.02)] transition-all duration-500 hover:-translate-y-1 hover:border-sand-300 hover:shadow-[0_24px_50px_-24px_rgba(77,48,25,0.35)]"
      >
        {/* En-tête — dégradé d'ambiance */}
        <div
          className={`relative h-44 overflow-hidden bg-gradient-to-br ${ACCENT_GRADIENT[region.accent]}`}
        >
          <div className="grain absolute inset-0 opacity-10" />
          {/* silhouette de dune */}
          <svg
            viewBox="0 0 400 120"
            preserveAspectRatio="none"
            className="absolute inset-x-0 bottom-0 h-20 w-full"
            aria-hidden="true"
          >
            <path
              d="M0,72 C90,40 180,84 260,60 C330,40 370,72 400,60 L400,120 L0,120 Z"
              fill="rgba(0,0,0,0.14)"
            />
            <path
              d="M0,92 C80,66 190,100 280,84 C340,74 380,94 400,86 L400,120 L0,120 Z"
              fill="rgba(0,0,0,0.22)"
            />
          </svg>
          <div className="absolute left-5 top-4 flex items-center gap-2">
            <span
              className={`rounded-full bg-black/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] backdrop-blur-sm ${ACCENT_TEXT[region.accent]}`}
            >
              {ACCENT_LABEL[region.accent]}
            </span>
          </div>
          <span className="absolute right-4 top-4 grid h-9 w-9 translate-y-1 place-items-center rounded-full bg-cream/90 text-sand-800 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            <ArrowUpRight className="h-4 w-4" />
          </span>
          <h3
            className={`absolute bottom-3 left-5 right-5 font-display text-2xl font-semibold leading-tight tracking-tight ${ACCENT_TEXT[region.accent]}`}
          >
            {region.name}
          </h3>
        </div>

        {/* Corps */}
        <div className="flex flex-1 flex-col p-6">
          <p className="text-sm italic text-terracotta-600">{region.tagline}</p>

          <dl className="mt-5 space-y-2.5 text-sm">
            <div className="flex items-center justify-between gap-3">
              <dt className="flex items-center gap-2 text-sand-500">
                <MapPin className="h-4 w-4" /> Situation
              </dt>
              <dd className="text-right font-medium text-sand-800">{region.location}</dd>
            </div>
            <div className="flex items-center justify-between gap-3">
              <dt className="flex items-center gap-2 text-sand-500">
                <Thermometer className="h-4 w-4" /> Climat
              </dt>
              <dd className="text-right font-medium text-sand-800">{region.climate}</dd>
            </div>
            <div className="flex items-center justify-between gap-3">
              <dt className="flex items-center gap-2 text-sand-500">
                <CloudRain className="h-4 w-4" /> Pluviométrie
              </dt>
              <dd className="text-right font-medium text-sand-800">{region.rainfall}</dd>
            </div>
          </dl>

          <div className="mt-5 rounded-2xl bg-sand-50 p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sand-500">
              Présence du fennec
            </p>
            <p className="mt-1.5 text-pretty text-sm leading-relaxed text-sand-700">
              {region.fennecPresence}
            </p>
          </div>

          <div className="mt-5 flex items-center gap-2 text-sm font-medium text-terracotta-600">
            Explorer cette région
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </div>
      </Link>
    </Reveal>
  );
}
