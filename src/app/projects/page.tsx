import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Block, FluidSection } from "@/components/Fluid";
import { PageTop } from "@/components/PageTop";
import { projectCover, projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "PROJECTS",
  description: "Past projects by Attuned Films: Chaortic, The Plastic Country, Fatboy, ACCIONA, TCS Sydney Marathon, Ride To Give and more.",
  alternates: { canonical: "/projects" },
  openGraph: { url: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <PageTop image="/images/site/projects-bg.jpg" />
      <FluidSection rows={[27, 36]} pad={18} bg="var(--maroon)">
        {/* Hovering a name fades its cover in behind the whole page (pure CSS) */}
        <Block d="1/2/27/12" m="1/2/37/10" z={3}>
          <ul className="proj-list">
            {projects.map((p) => (
              <li key={p.path}>
                <Link href={p.path} className="proj group block py-[0.3em] font-[family-name:var(--font-bebas),'Bebas_Neue',sans-serif] text-[50px] leading-[1.1]">
                  <span className="relative z-[2] text-black transition-colors duration-300 group-hover:text-white group-focus-visible:text-white">{p.title}</span>
                  <span className="pointer-events-none fixed inset-0 z-[1] opacity-0 transition-opacity duration-[400ms] ease-[ease] group-hover:opacity-100 group-focus-visible:opacity-100" aria-hidden>
                    <Image src={projectCover(p)} alt="" fill sizes="100vw" className="object-cover" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Block>
        <Block d="14/15/28/21" m="44/2/59/10" hideMobile z={2}>
          <div className="relative h-full w-full">
            <Image src="/images/site/projects-2.jpg" alt="Behind the scenes: filming with a gimbal" fill sizes="25vw" className="object-contain" />
          </div>
        </Block>
        <Block d="3/17/20/26" m="37/2/51/10" hideMobile z={1}>
          <div className="relative h-full w-full">
            <Image src="/images/site/projects-1.jpg" alt="Behind the scenes at URBNSURF" fill sizes="35vw" className="object-contain" />
          </div>
        </Block>
      </FluidSection>
    </>
  );
}
