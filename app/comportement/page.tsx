import type { Metadata } from "next";
import { BehaviorClient } from "@/components/behavior/BehaviorClient";

export const metadata: Metadata = {
  title: "Comportement & mode de vie",
  description:
    "Le comportement du fennec : vie nocturne, organisation sociale familiale, alimentation omnivore opportuniste et communication vocale et olfactive.",
};

export default function ComportementPage() {
  return <BehaviorClient />;
}
