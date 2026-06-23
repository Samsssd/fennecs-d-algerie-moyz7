import Link from "next/link";
import { FennecMark } from "@/components/FennecMark";
import { DuneDivider } from "@/components/DuneScene";

const FOOTER_NAV = [
  { href: "/", label: "Accueil" },
  { href: "/anatomie", label: "Anatomie" },
  { href: "/comportement", label: "Comportement" },
  { href: "/regions", label: "Régions" },
  { href: "/conservation", label: "Conservation" },
  { href: "/culture", label: "Culture" },
];

export function Footer() {
  return (
    <footer className="relative mt-auto">
      <DuneDivider variant="night" className="text-night-950" />
      <div className="relative overflow-hidden bg-night-950 text-cream">
        <div className="grain absolute inset-0 opacity-[0.07]" />
        {/* Lueur de lune en arrière-plan */}
        <div className="pointer-events-none absolute -top-24 right-12 h-56 w-56 rounded-full bg-cream/5 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 py-16 sm:px-8">
          <div className="grid gap-12 md:grid-cols-12">
            {/* Marque */}
            <div className="md:col-span-5">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-night-800 text-sand-300">
                  <FennecMark className="h-7 w-7" />
                </span>
                <div>
                  <p className="font-display text-xl font-semibold text-cream">
                    Fennec d&apos;Algérie
                  </p>
                  <p className="text-xs uppercase tracking-[0.3em] text-cream/40">
                    Le renard du désert
                  </p>
                </div>
              </div>
              <p className="mt-6 max-w-sm text-pretty text-sm leading-relaxed text-cream/55">
                Une invitation à découvrir Vulpes zerda, plus petit canidé du
                monde et figure emblématique du Sahara algérien — de ses
                adaptations prodigieuses à sa place dans la culture.
              </p>
            </div>

            {/* Navigation */}
            <div className="md:col-span-3">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold/70">
                Explorer
              </p>
              <ul className="mt-5 space-y-2.5">
                {FOOTER_NAV.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-cream/60 transition-colors hover:text-cream"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Patrimoine */}
            <div className="md:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold/70">
                Patrimoine naturel
              </p>
              <p className="mt-5 text-pretty text-sm leading-relaxed text-cream/55">
                Le fennec fait partie du patrimoine naturel vivant de
                l&apos;Algérie. Protégé par la loi et présent des dunes du Grand
                Erg aux plateaux du Tassili, il rappelle la richesse fragile de
                la faune saharienne.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {["IUCN LC", "CITES II", "Espèce protégée"].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-cream/15 px-3 py-1 text-[11px] font-medium text-cream/55"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-cream/10 pt-8 sm:flex-row sm:items-center">
            <p className="text-xs text-cream/40">
              © {new Date().getFullYear()} — Fennec d&apos;Algérie. Hommage à la
              faune du Sahara.
            </p>
            <p className="text-xs text-cream/40">
              Conçu avec soin pour célébrer le désert algérien.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
