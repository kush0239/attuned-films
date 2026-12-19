import type { Metadata } from "next";
import Image from "next/image";
import { SiteHeader } from "@/components/SiteHeader";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Feel like collaborating? Contact Attuned Films: ${site.email}, ${site.phoneDisplay}. Based out of Sydney, Australia.`,
  alternates: { canonical: "/contact" },
  openGraph: { url: "/contact" },
};

export default function ContactPage() {
  return (
    <section className="relative flex min-h-[100vh] flex-col bg-[var(--ink)] text-white">
      <Image src="/images/site/contact-bg.jpg" alt="" fill priority sizes="100vw" className="object-cover" style={{ objectPosition: "67.5% 44%" }} />
      <SiteHeader />
      <div className="relative flex flex-1 flex-col justify-center" style={{ paddingTop: "10vmax", paddingBottom: "10vmax" }}>
        <div className="sq ml-[calc(6vw-17px)] mr-[calc(6vw-17px)] bg-[rgba(3,3,2,0.84)] px-[34px] pb-[11px] pt-[17px] md:ml-[calc(4vw-17px)] md:mr-0 md:w-[calc(40.48vw+34px)]">
          <h2>
            <strong>Feel like collaborating? </strong>
          </h2>
          <h4>Contact us using the details below.</h4>
          <p className="large">
            <a href={`mailto:${site.email}`} className="!no-underline">{site.email}</a>
            <br />
            <a href={`tel:${site.phoneE164}`} className="!no-underline">{site.phoneDisplay}</a>
          </p>
          <p>
            Based out of
            <br />
            Sydney, Australia.
          </p>
        </div>
      </div>
    </section>
  );
}
