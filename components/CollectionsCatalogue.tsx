"use client";

import { useSearchParams } from "next/navigation";
import Catalogue from "@/components/Catalogue";

/** Reads ?material= on the client so /collections stays statically prerendered. */
export default function CollectionsCatalogue() {
  const material = useSearchParams().get("material") ?? "All materials";
  // Key remounts the catalogue when arriving with a different ?material= filter
  return <Catalogue key={material} initialMaterial={material} />;
}
