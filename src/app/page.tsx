import Image from "next/image";
import Link from "next/link";
import { Block, FluidSection, Line, Text } from "@/components/Fluid";
import { SocialIcon, socialLinks } from "@/components/Social";
import { YouTube } from "@/components/YouTubeFacade";
import { logos } from "@/data/logos";
import { site } from "@/data/site";

/*
 * HOMEPAGE: section-by-section copy of attunedfilms.com.au.
 * Grid positions ("row/col/row/col") are taken from the live site.
 */

const MARQUEE = "Byron bay international film festival ~ Best Experimental Film Award";

export default function HomePage() {
  return (
    <>
      {/* 1. Banner photo (no header on the homepage, same as the live site) */}
      <FluidSection rows={[14, 8]} rowGap={[0, 0]} background={<Image src="/images/site/home-banner.jpg" alt="" fill priority sizes="100vw" className="object-cover" style={{ objectPosition: "23.6% 66.4%" }} />}>
        <Block d="1/2/2/3" m="1/2/2/3" />
      </FluidSection>

      {/* 2. Wordmark + tagline between two lines */}
      <FluidSection rows={[8, 7]} pad={1} bg="#fff">
        <Block d="3/8/6/20" m="1/2/7/10" align="center">
          <div className="relative h-full w-full">
            <Image src="/images/brand/attuned-films-wordmark.png" alt="Attuned Films." fill priority sizes="(min-width: 768px) 46vw, 90vw" className="object-contain" />
          </div>
        </Block>
        <Line d="7/8/8/20" m="2/2/3/10" align="end" />
        <Text d="6/10/7/18" m="5/2/7/10" html={`<p style="text-align:center">${site.tagline}</p>`} />
        <Line d="2/8/3/20" m="6/2/7/10" align="start" />
      </FluidSection>

      {/* 3. Past projects: looping background video */}
      <FluidSection
        rows={[14, 2]}
        pad={33}
        minHeight="33vh"
        bg="#000"
        color="#fff"
        className="group/pp overflow-hidden"
        background={
          <video className="absolute inset-0 h-full w-full object-cover transition-[filter,transform] duration-[450ms] group-hover/pp:scale-[1.03] group-hover/pp:blur-[5px]" src="/videos/home-past-projects.mp4" poster="/videos/home-past-projects-poster.jpg" autoPlay muted loop playsInline preload="metadata" aria-hidden />
        }
      >
        <Block d="7/11/9/17" m="1/4/3/8" align="center">
          <Link href="/projects" className="btn-line h-full w-full font-[family-name:var(--font-head)] text-[length:var(--fs-h1)] tracking-[0.4em] transition-colors duration-[450ms] group-hover/pp:border-[#f5f5f0] group-hover/pp:bg-[#f5f5f0] group-hover/pp:text-[#171717]" style={{ padding: "0 20.8px" }}>
            PAST PROJECTS
          </Link>
        </Block>
      </FluidSection>

      {/* 4. Trusted by: logo grid */}
      <FluidSection rows={[18, 39]} rowGap={[0, 0]} pad={33} minHeight="33vh" bg="#fff">
        <Text d="1/11/2/17" m="1/2/3/10" html='<p style="text-align:center"><strong>TRUSTED BY</strong></p>' />
        <Line d="2/12/3/16" m="3/2/4/10" />
        {logos.map((l) => (
          <Block key={l.file} d={l.d} m={l.m} align="center" className="mix-blend-multiply">
            <div className="relative h-full w-full">
              <Image src={`/images/logos/${l.file}`} alt={l.name} fill sizes="(min-width: 768px) 15vw, 40vw" className="object-contain" />
            </div>
          </Block>
        ))}
      </FluidSection>

      {/* 5. Services */}
      <FluidSection rows={[8, 21]} pad={12} bg="#000" color="#fff">
        <Text d="1/12/4/16" m="1/2/3/10" html='<p style="text-align:center"><strong>SERVICES</strong></p>' />
        <Text d="2/2/4/8" m="5/2/7/10" html='<h3 style="text-align:center">PRE-PRODUCTION</h3>' />
        <Line d="3/3/4/7" m="6/2/7/10" />
        <Text d="2/8/4/14" m="3/2/5/10" html='<h3 style="text-align:center">CINEMATOGRAPHY</h3>' />
        <Line d="3/9/4/13" m="4/2/5/10" />
        <Text d="2/14/4/20" m="7/2/9/10" html='<h3 style="text-align:center">POST- PRODUCTION - EDITING</h3>' />
        <Line d="3/15/4/19" m="8/2/9/10" />
        <Text d="2/20/4/26" m="9/2/11/10" html='<h3 style="text-align:center">VIDEOGRAPHY</h3>' />
        <Line d="3/21/4/25" m="10/2/11/10" />
        <Text
          d="4/3/7/25"
          m="11/2/17/10"
          html='<p style="text-align:center">Producing high quality films and video content for a diverse range of clients within Australia and Worldwide. <br>Attuned Films was founded on  creativity and professionalism, with the  goal of producing high quality video content.  </p>'
        />
        <Text d="6/4/9/25" m="16/2/20/10" html='<p style="text-align:center">With a focus on a client-collaboration-approach to video production, Declan is passionate in working closely with the client from pre to post-production.</p>' />
        <Text d="7/3/9/25" m="20/2/22/10" html={`<p style="text-align:center">Keen to connect? Hit us up,<br><strong><em>${site.email}</em></strong></p>`} />
      </FluidSection>

      {/* 6. Latest short film (maroon card) */}
      <section className="bg-white py-[4vw]">
        <div className="mx-[4vw] bg-[var(--maroon)] pb-[1vmax] text-white max-md:px-[6vw] max-md:pt-[9px]">
          <div className="mx-auto md:w-[calc((53.75vw+34px)*10/12)]">
            <div className="sq py-[17px] md:px-[17px]">
              <p style={{ textAlign: "center" }}><strong>LATEST SHORT FILM</strong></p>
            </div>
            <div className="py-[17px] md:px-[17px]">
              <Image src="/images/brand/chaortic-title.png" alt="Chaortic" width={1200} height={300} sizes="(min-width: 768px) 45vw, 80vw" className="h-auto w-full" />
            </div>
            <div className="sq py-[17px] md:px-[17px]">
              <p style={{ textAlign: "center" }}>
                <em>
                  An award winning, underground surf film. Winning Best Experimental Film at Byron Bay Film Festival 2026, Chaortic challenges perceptions as it navigates the protagonists battle between the dualities of life, Chaos vs Order, Masculine vs Feminine, Light vs Dark...
                </em>
              </p>
            </div>
            <div className="py-[17px] md:px-[17px]">
              <YouTube id="dh96uYElOKA" title="Chaortic ~ An Experimental Short Film" />
            </div>
            <div className="overflow-hidden py-[17px] md:px-[17px]" aria-label={MARQUEE}>
              <div className="marquee-track flex w-max whitespace-nowrap font-[family-name:var(--font-head)] text-[length:var(--fs-h1)] leading-[1.4] tracking-[0.09em]" aria-hidden>
                {Array.from({ length: 8 }).map((_, i) => (
                  <span key={i} className="pr-[0.5em]">
                    {MARQUEE} <span className="px-[0.25em]">〰️</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Declan Harding */}
      <section className="bg-[var(--grey)] text-black" style={{ paddingTop: "1vmax", paddingBottom: "1vmax" }}>
        <div className="mx-auto grid w-[calc(100vw-12vw)] md:w-[min(993px,69vw)] md:grid-cols-2 md:items-center">
          <div className="relative aspect-[2/3] w-full md:order-2">
            <Image src="/images/site/declan.jpg" alt="Declan Harding filming with a cinema camera" fill sizes="(min-width: 768px) 35vw, 90vw" className="object-cover" />
          </div>
          <div className="sq relative max-md:-mt-[17px] max-md:px-[14px] max-md:pb-[24px] md:order-1 md:pl-[25px]">
            <h2 style={{ lineHeight: 1.5, marginBottom: "0.4rem" }}>
              <span className="bg-[var(--grey)]">Declan </span>
              <span className="bg-[var(--grey)]">Harding</span>
            </h2>
            <p className="small" style={{ marginTop: 0 }}>
              Award Winning
              <br />
              <strong>Director of Photography / Creative Director</strong>
            </p>
            <p className="small">
              With over 7 years of experience in the industry,
              <br />
              Declan brings a unique energy to the film making process.
            </p>
          </div>
        </div>
      </section>

      {/* 8. Contact */}
      <section className="bg-[var(--ink)] text-white" style={{ paddingTop: "1vmax", paddingBottom: "1vmax" }}>
        <div className="mx-auto flex w-[calc(100vw-12px)] flex-col items-center md:w-[min(1001px,69.5vw)]">
          <Link href="/contact" className="btn-line font-[family-name:var(--font-head)] text-[16px] tracking-[1em] max-md:mt-[17px]" style={{ padding: "20.8px 51.2px" }}>
            Contact
          </Link>
          <div className="sq mt-[17px] w-full p-[17px] text-center">
            <p>
              <em>EMAIL: </em>
              <a href={`mailto:${site.email}`} className="text-[var(--grey)]"><strong><em>{site.email}</em></strong></a>
              <br />
              <em>PHONE:</em> <strong className="text-[var(--grey)]">{site.phoneDisplay}</strong>
            </p>
            <p className="text-[var(--grey)]">
              <em>Based out of</em>
              <br />
              {site.location.display}
            </p>
          </div>
          <ul className="flex gap-[14px] p-[17px]">
            {socialLinks.map((s) => (
              <li key={s.key}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="block">
                  <SocialIcon name={s.key} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
