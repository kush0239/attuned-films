import Image from "next/image";

/** Footer: full-width photo band, same as the live site. */
export function SiteFooter() {
  return (
    <footer className="relative min-h-[42vh] bg-black">
      <Image src="/images/site/footer.jpg" alt="Declan Harding holding a cinema camera" fill sizes="100vw" className="object-cover" style={{ objectPosition: "36.1% 78.4%" }} />
    </footer>
  );
}
