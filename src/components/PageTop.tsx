import Image from "next/image";
import { SiteHeader } from "@/components/SiteHeader";

/**
 * Top of every inner page: background image with the header over it,
 * plus one empty grid row below (as on the live site).
 */
export function PageTop({ image, alt = "", focal = "50% 50%" }: { image: string; alt?: string; focal?: string }) {
  return (
    <section className="relative" style={{ paddingTop: "0.1vmax", paddingBottom: "0.1vmax" }}>
      <Image src={image} alt={alt} fill priority sizes="100vw" className="object-cover" style={{ objectPosition: focal }} />
      <SiteHeader />
      <div className="h-[59px] md:h-[var(--row)]" />
    </section>
  );
}
