import type { Metadata } from "next";
import { RegionsClient } from "@/components/regions/RegionsClient";

export const metadata: Metadata = {
  title: "Régions sahariennes",
  description:
    "Les régions algériennes où vit le fennec : Grand Erg Oriental, Ahaggar et Tassili n'Ajjer — géographie, climat et présence de l'espèce.",
};

export default function RegionsPage() {
  return <RegionsClient />;
}
