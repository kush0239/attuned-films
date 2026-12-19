import { projectCover, type Project, type Video } from "@/data/projects";
import { site } from "@/data/site";

/** Structured data (schema.org) for search engines. Nodes link via @id. */
export const ids = {
  org: `${site.url}/#organization`,
  person: `${site.url}/#declan-harding`,
  website: `${site.url}/#website`,
};

export const abs = (path: string) => (path.startsWith("http") ? path : `${site.url}${path}`);
const stripHtml = (html: string) => html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

export function organizationGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["ProfessionalService", "Organization"],
        "@id": ids.org,
        name: site.name,
        legalName: site.legalName,
        url: site.url,
        logo: abs("/images/brand/attuned-films-wordmark.png"),
        image: abs("/images/site/header-bg.jpg"),
        description: site.description,
        slogan: site.tagline,
        email: site.email,
        telephone: site.phoneE164,
        address: { "@type": "PostalAddress", addressLocality: site.location.locality, addressRegion: site.location.region, addressCountry: site.location.country },
        areaServed: site.areaServed.map((name) => ({ "@type": "Place", name })),
        founder: { "@id": ids.person },
        sameAs: Object.values(site.socials),
        knowsAbout: ["Cinematography", "Pre-production", "Post-production", "Video editing", "Videography", "Documentary film"],
      },
      {
        "@type": "Person",
        "@id": ids.person,
        name: site.founder.name,
        jobTitle: site.founder.jobTitle,
        image: abs(site.founder.image),
        worksFor: { "@id": ids.org },
        homeLocation: { "@type": "Place", name: site.location.display },
        award: "Best Experimental Film, Byron Bay International Film Festival 2026",
        sameAs: [site.socials.linkedin],
      },
      { "@type": "WebSite", "@id": ids.website, url: site.url, name: site.name, publisher: { "@id": ids.org }, inLanguage: "en-AU" },
    ],
  };
}

function allVideos(p: Project): Video[] {
  const v: Video[] = [p.hero.video];
  for (const s of p.sections) {
    if (s.type === "videoRows") v.push(...s.items.map((i) => i.video), ...(s.grid?.videos ?? []));
    if (s.type === "videoGrid") v.push(...s.videos);
    if (s.type === "fullFilm") v.push(s.video);
  }
  return v;
}

export function projectGraph(p: Project) {
  const url = abs(p.path);
  // Google needs uploadDate on VideoObject, so only videos that have one are listed.
  const videos = allVideos(p).filter((v) => v.youtube && v.uploadDate);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${url}#work`,
        name: p.pageTitle,
        abstract: p.summary,
        description: p.info.rows.map((r) => stripHtml(r.html)).join(" "),
        url,
        image: abs(projectCover(p)),
        creator: { "@id": ids.org },
        contributor: { "@id": ids.person },
        ...(videos.length && { video: videos.map((v) => ({ "@id": `${url}#video-${v.youtube}` })) }),
      },
      ...videos.map((v) => ({
        "@type": "VideoObject",
        "@id": `${url}#video-${v.youtube}`,
        name: v.title,
        description: p.summary,
        thumbnailUrl: `https://i.ytimg.com/vi/${v.youtube}/maxresdefault.jpg`,
        embedUrl: `https://www.youtube-nocookie.com/embed/${v.youtube}`,
        contentUrl: `https://www.youtube.com/watch?v=${v.youtube}`,
        uploadDate: v.uploadDate,
        ...(v.duration && { duration: v.duration }),
        creator: { "@id": ids.org },
      })),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Projects", item: abs("/projects") },
          { "@type": "ListItem", position: 2, name: p.title, item: url },
        ],
      },
    ],
  };
}
