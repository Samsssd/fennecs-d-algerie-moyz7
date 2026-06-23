import { RegionDetailClient } from "@/components/regions/RegionDetailClient";

export function generateStaticParams() {
  return [
    { id: "grand-erg-oriental" },
    { id: "ahaggar" },
    { id: "tassili-n-ajjer" },
  ];
}

export default async function RegionPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <RegionDetailClient id={id} />;
}
