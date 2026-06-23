import { Reveal } from "@/components/Reveal";
import { FennecMark } from "@/components/FennecMark";
import { SectionHeading } from "@/components/SectionHeading";

const VITALS = [
  { label: "Nom scientifique", value: "Vulpes zerda" },
  { label: "Famille", value: "Canidés (Canidae)" },
  { label: "Poids", value: "0,7 – 1,6 kg" },
  { label: "Hauteur au garrot", value: "≈ 20 cm" },
  { label: "Espérance de vie", value: "≈ 10 ans" },
  { label: "Activité", value: "Nocturne / crépusculaire" },
  { label: "Régime", value: "Omnivore opportuniste" },
  { label: "Statut UICN", value: "Préoccupation mineure" },
];

export function Portrait() {
  return (
    <section className="relative overflow-hidden bg-cream py-28 sm:py-36">
      {/* Grand chiffre décoratif */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-6 top-10 select-none font-display text-[16rem] font-semibold leading-none text-sand-100 sm:text-[24rem]"
      >
        01
      </span>

      <div className="relative mx-auto max-w-7xl px-6 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
          {/* Fiche d'identité — sticky */}
          <Reveal className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <div className="relative overflow-hidden rounded-[2rem] border border-sand-200 bg-sand-50 p-8 shadow-[0_30px_60px_-40px_rgba(77,48,25,0.4)]">
                <FennecMark className="pointer-events-none absolute -right-8 -top-8 h-40 w-40 text-sand-200" />
                <p className="relative text-xs font-semibold uppercase tracking-[0.3em] text-terracotta-600">
                  Fiche d&apos;identité
                </p>
                <h3 className="relative mt-4 font-display text-3xl font-semibold text-sand-900">
                  Vulpes zerda
                </h3>
                <p className="relative mt-1 text-sm italic text-sand-500">
                  Le fennec, plus petit canidé du monde
                </p>

                <dl className="relative mt-8 divide-y divide-sand-200/80">
                  {VITALS.map((v) => (
                    <div
                      key={v.label}
                      className="flex items-baseline justify-between gap-4 py-3"
                    >
                      <dt className="text-sm text-sand-500">{v.label}</dt>
                      <dd className="text-right text-sm font-semibold text-sand-800">
                        {v.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </Reveal>

          {/* Prose éditoriale */}
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Portrait"
              title={
                <>
                  Un génie de l&apos;adaptation,
                  <br />
                  taillé pour le sable.
                </>
              }
            />
            <Reveal delay={120}>
              <div className="mt-8 space-y-6 text-pretty text-lg leading-relaxed text-sand-700">
                <p>
                  Le fennec est le plus petit canidé du monde : à peine plus
                  d&apos;un kilogramme pour un animal tout en oreilles et en
                  ruse. On le rencontre dans les sables du Sahara algérien, du
                  Grand Erg Oriental aux confins du Tassili n&apos;Ajjer, où sa
                  silhouette crème se fond dans les dunes au crépuscule.
                </p>
                <p>
                  Chaque trait de son anatomie raconte une réponse millimétrée
                  à l&apos;extrême aridité : des oreilles qui dissipent la
                  chaleur et chassent dans le noir, une fourrure qui isole du
                  soleil comme du froid nocturne, des coussinets veloutés qui
                  foulent le sable brûlant. Et un métabolisme si économe
                  qu&apos;il peut vivre sans boire une seule goutte d&apos;eau
                  libre.
                </p>
              </div>
            </Reveal>

            <Reveal delay={220}>
              <figure className="mt-10 border-l-2 border-terracotta-500 pl-6">
                <blockquote className="font-display text-2xl font-medium italic leading-snug text-sand-900 sm:text-3xl">
                  « Le fennec ne combat pas le désert : il en épouse les
                  formes, jusqu&apos;à en devenir l&apos;esprit. »
                </blockquote>
                <figcaption className="mt-4 text-sm uppercase tracking-[0.2em] text-sand-500">
                  Carnet de bord saharien
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
