import type { Metadata } from "next";
import { ConservationClient } from "@/components/conservation/ConservationClient";

export const metadata: Metadata = {
  title: "Conservation & menaces",
  description:
    "Menaces pesant sur le fennec algérien — trafic, dégradation de l'habitat, routes, climat — et efforts de conservation : protection juridique, parcs nationaux, CITES, sensibilisation.",
};

export default function ConservationPage() {
  return <ConservationClient />;
}
