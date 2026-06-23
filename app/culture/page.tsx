import type { Metadata } from "next";
import { CultureClient } from "@/components/culture/CultureClient";

export const metadata: Metadata = {
  title: "Mythes & culture",
  description:
    "Le fennec dans la culture algérienne et saharienne : contes amazighs, symbolique du désert, art rupestre du Tassili, surnom de l'équipe nationale et représentations modernes.",
};

export default function CulturePage() {
  return <CultureClient />;
}
