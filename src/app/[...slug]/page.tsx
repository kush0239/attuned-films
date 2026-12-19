import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { area, Block, colsPx, FluidSection, Line, MOBILE_W, mRowsFor, rowsFor, Text } from "@/components/Fluid";
import { GalleryReel } from "@/components/GalleryReel";
import { JsonLd } from "@/components/JsonLd";
import { PageTop } from "@/components/PageTop";
import { Vimeo, YouTube } from "@/components/YouTubeFacade";
import { getProjectByPath, projectCover, projectDir, projects, type Project, type Section, type Video } from "@/data/projects";
import { imageSize, listImages } from "@/lib/image-size";
import { projectGraph } from "@/lib/schema";

/*
 * PROJECT PAGE TEMPLATE
 * Builds every project page from src/data/projects.ts using the same grid
 * positions as the original Squarespace pages. You shouldn't need to edit this
 * to add a project.
 */

const pathFromSlug = (slug: string[]) => "/" + slug.map(decodeURIComponent).join("/");

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.path.slice(1).split("/") }));
}

export async function generateMetadata({ params }: PageProps<"/[...slug]">): Promise<Metadata> {
  const p = getProjectByPath(pathFromSlug((await params).slug));
  if (!p) return {};
  return {
    title: p.pageTitle,
    description: p.summary,
    alternates: { canonical: p.path },
    openGraph: { type: "article", url: p.path, title: `${p.pageTitle} — Attuned Films`, description: p.summary, images: [{ url: projectCover(p), alt: p.pageTitle }] },
  };
}

/* ---------- building blocks ---------- */

function Player({ video, vertical }: { video: Video; vertical?: boolean }) {
  if (video.vimeo) return <Vimeo id={video.vimeo} title={video.title} />;
  return <YouTube id={video.youtube!} title={video.title} vertical={vertical} />;
}

const label = (text: string, align = "center") => `<h3 style="text-align:${align}">${text}</h3>`;
const INK = "var(--ink)";

/** Maroon band with the main video */
function Hero({ hero }: { hero: Project["hero"] }) {
  const cols = { full: [5, 23], large: [7, 21], medium: [8, 20], vertical: [11, 17] }[hero.size];
  const vertical = hero.size === "vertical";
  const w = colsPx(cols[1] - cols[0]);
  const vRows = rowsFor(vertical ? (w * 16) / 9 : (w * 9) / 16);
  const start = hero.label ? 4 : (hero.top ?? 2) + 1;
  const bottom = hero.label || hero.top === 1 ? 1 : 2;
  const mCols = vertical ? [3, 9] : [2, 10];
  const mw = (MOBILE_W * (mCols[1] - mCols[0])) / 8;
  const mvRows = mRowsFor(vertical ? (mw * 16) / 9 : (mw * 9) / 16);
  const mStart = hero.label ? 4 : 2;
  return (
    <FluidSection rows={[start - 1 + vRows + bottom, mStart - 1 + mvRows + 1]} bg="var(--maroon)" color="#fff">
      {hero.label && (
        <>
          <Text d="2/10/3/18" m="2/2/3/10" html={label(hero.label)} />
          <Line d="3/11/4/17" m="3/3/4/9" color={INK} />
        </>
      )}
      <Block d={area(start, cols[0], start + vRows, cols[1])} m={area(mStart, mCols[0], mStart + mvRows, mCols[1])}>
        <Player video={hero.video} vertical={vertical} />
      </Block>
    </FluidSection>
  );
}

/** White section: side image/video + label/value rows */
function Info({ p }: { p: Project }) {
  const { info } = p;
  const L = {
    default: { media: [2, 9], label: [10, 12], title: [11, 21], content: [11, 24] },
    wide: { media: [2, 15], label: [15, 17], title: [16, 25], content: [16, 25] },
    square: { media: [2, 12], label: [12, 14], title: [13, 26], content: [13, 26] },
  }[info.layout ?? "default"];

  // media size
  const mw = colsPx(L.media[1] - L.media[0]);
  let media: ReactNode;
  let ratio: number; // height / width
  if ("image" in info.media) {
    const src = `${projectDir(p)}/${info.media.image}`;
    const s = imageSize(src);
    ratio = info.layout === "square" ? 1 : s.height / s.width;
    media =
      info.layout === "square" ? (
        <div className="relative aspect-square w-full">
          <Image src={src} alt={p.pageTitle} fill sizes="(min-width: 768px) 40vw, 90vw" className="object-contain" />
        </div>
      ) : (
        <Image src={src} alt={p.pageTitle} width={s.width} height={s.height} sizes="(min-width: 768px) 40vw, 90vw" className="h-auto w-full" />
      );
  } else {
    ratio = info.media.vertical ? 16 / 9 : 9 / 16;
    media = <YouTube id={info.media.youtube} title={info.media.title} vertical={info.media.vertical} />;
  }

  const blocks: ReactNode[] = [];
  // desktop row counter (r) and mobile row counter (mr); media takes mobile row 1
  let r = 1;
  let mr = 2;
  blocks.push(<Text key="tl" d={area(r, L.label[0], r + 1, L.label[1])} m={area(mr, 2, mr + 1, 10)} html={label(`<em>${info.titleLabel}</em>`, "left")} />);
  if (!info.titleInline) r++;
  mr++;
  blocks.push(<Text key="t" d={area(r, L.title[0], r + 1, L.title[1])} m={area(mr, 3, mr + 1, 11)} html={`<h2>${info.title}</h2>`} />);
  r++;
  mr++;
  info.rows.forEach((row, i) => {
    blocks.push(<Text key={`l${i}`} d={area(r, L.label[0], r + 1, L.label[1])} m={area(mr, 2, mr + 1, 10)} html={label(`<em>${row.label}</em>`, "left")} />);
    blocks.push(<Text key={`c${i}`} d={area(r + 1, L.content[0], r + 2, L.content[1])} m={area(mr + 1, 3, mr + 2, 11)} html={row.html} />);
    r += 2;
    mr += 2;
  });
  const mediaRows = rowsFor(mw * ratio);

  return (
    <FluidSection rows={[Math.max(r - 1, mediaRows), mr]} pad={11} bg="#fff" color="#000">
      <Block d={area(1, L.media[0], 1 + mediaRows, L.media[1])} m="1/2/2/10">
        {media}
      </Block>
      {blocks}
    </FluidSection>
  );
}

/** Grid of videos (columns 2-4) starting at desktop row `row` / mobile row `mrow` */
function videoGrid(videos: Video[], columns: 2 | 3 | 4, row: number, mrow: number, keyPrefix: string) {
  const span = { 2: 12, 3: 8, 4: 6 }[columns];
  const vRows = rowsFor((colsPx(span) * 9) / 16);
  const mvRows = mRowsFor((MOBILE_W * 9) / 16);
  const blocks = videos.map((v, i) => {
    const r = row + Math.floor(i / columns) * vRows;
    const c = 2 + (i % columns) * span;
    const m = mrow + i * mvRows;
    return (
      <Block key={`${keyPrefix}${i}`} d={area(r, c, r + vRows, c + span)} m={area(m, 2, m + mvRows - 1, 10)}>
        <Player video={v} />
      </Block>
    );
  });
  return { blocks, rows: Math.ceil(videos.length / columns) * vRows, mrows: videos.length * mvRows };
}

function ExtraSection({ s }: { s: Section }) {
  if (s.type === "fullFilm") {
    const vRows = rowsFor((colsPx(18) * 9) / 16);
    const mv = mRowsFor((MOBILE_W * 9) / 16);
    return (
      <FluidSection rows={[3 + vRows + 1, 3 + mv + 1]} bg="#000" color="#fff">
        <Text d="2/10/3/18" m="2/2/3/10" html={label(s.heading)} />
        <Line d="3/11/4/17" m="3/3/4/9" color={INK} />
        <Block d={area(4, 5, 4 + vRows, 23)} m={area(4, 2, 4 + mv, 10)}>
          <Player video={s.video} />
        </Block>
      </FluidSection>
    );
  }

  if (s.type === "videoGrid") {
    const g = videoGrid(s.videos, s.columns, 4, 4, "g");
    return (
      <FluidSection rows={[3 + g.rows + 1, 3 + g.mrows + 1]} bg="var(--maroon)" color="#fff">
        <Line d="1/11/2/17" m="3/2/4/10" color={INK} />
        <Text d="2/8/4/20" m="2/2/3/10" html={`<h4 style="text-align:center">${s.heading}</h4>`} />
        {g.blocks}
      </FluidSection>
    );
  }

  if (s.type === "videoRows") {
    const vRows = rowsFor((colsPx(8) * 9) / 16);
    const mv = mRowsFor((MOBILE_W * 9) / 16);
    const blocks: ReactNode[] = [];
    let r = 1;
    let mr = 1;
    s.items.forEach((it, i) => {
      blocks.push(<Line key={`l${i}`} d={area(r, 20, r + 1, 26)} m={area(mr + 1 + mv, 2, mr + 2 + mv, 10)} color={INK} />);
      blocks.push(<Text key={`t${i}`} d={area(r + 1, 14, r + vRows - 1, 26)} m={area(mr, 2, mr + 1, 10)} html={it.html} style={{ textAlign: "right" }} />);
      blocks.push(
        <Block key={`v${i}`} d={area(r + 1, 2, r + 1 + vRows, 10)} m={area(mr + 1, 2, mr + 1 + mv, 10)}>
          <Player video={it.video} />
        </Block>,
      );
      r += vRows;
      mr += mv + 2;
    });
    r += 1;
    if (s.grid) {
      blocks.push(<Line key="gl" d={area(r, 11, r + 1, 17)} m={area(mr, 2, mr + 1, 10)} color={INK} />);
      blocks.push(<Text key="gh" d={area(r + 1, 8, r + 3, 20)} m={area(mr + 1, 2, mr + 2, 10)} html={`<h4 style="text-align:center">${s.grid.heading}</h4>`} />);
      const g = videoGrid(s.grid.videos, s.grid.columns, r + 3, mr + 2, "g");
      blocks.push(...g.blocks);
      r += 3 + g.rows;
      mr += 2 + g.mrows;
    }
    return (
      <FluidSection rows={[r, mr]} bg="var(--maroon)" color="#fff" className="[&_.sq_h2]:mb-8 [&_.sq_p]:mt-4">
        {blocks}
      </FluidSection>
    );
  }

  // mediaTrio (Clutch Glue)
  const clip = (src: string) => (
    <video className="aspect-[9/16] w-full object-cover" src={src} autoPlay muted loop playsInline preload="metadata" aria-hidden />
  );
  return (
    <FluidSection rows={[19, 38]} bg="#fff">
      <Block d="3/3/16/8" m="1/2/20/10">{clip(s.left)}</Block>
      <Block d="1/9/19/19" m="1/2/2/3" hideMobile>
        <div className="relative h-full w-full">
          <Image src={s.center.startsWith("/") ? s.center : `/images/projects/clutch-glue/${s.center}`} alt="Clutch Glue behind the scenes" fill sizes="40vw" className="object-contain" />
        </div>
      </Block>
      <Block d="3/20/16/25" m="20/2/39/10">{clip(s.right)}</Block>
    </FluidSection>
  );
}

/* ---------- page ---------- */

export default async function ProjectPage({ params }: PageProps<"/[...slug]">) {
  const p = getProjectByPath(pathFromSlug((await params).slug));
  if (!p) notFound();

  const gallery = listImages(`${projectDir(p)}/gallery`).map((src) => ({ src, ...imageSize(src) }));

  return (
    <>
      <JsonLd data={projectGraph(p)} />
      <PageTop image="/images/site/header-bg.jpg" focal="53.8% 32.8%" />
      <Hero hero={p.hero} />
      <Info p={p} />
      {p.sections.map((s, i) => (
        <ExtraSection key={i} s={s} />
      ))}
      {gallery.length > 0 && <GalleryReel images={gallery} alt={p.pageTitle} />}
    </>
  );
}
