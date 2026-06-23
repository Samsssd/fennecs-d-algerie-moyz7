import type { Metadata } from "next";
import { AnatomyClient } from "@/components/anatomy/AnatomyClient";

export const metadata: Metadata = {
  title: "Anatomie & adaptations",
  description:
    "Explorer les caractéristiques physiques uniques du fennec : oreilles radars, fourrure bouclier, pattes veloutées et thermorégulation sans eau.",
};

export default function AnatomiePage() {
  return <AnatomyClient />;
}
