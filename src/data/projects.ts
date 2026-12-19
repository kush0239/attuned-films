/**
 * ============================================================================
 *  PROJECTS
 * ============================================================================
 *  Every project page and the list on /projects come from this file.
 *  Copy is identical to the original Squarespace site.
 *
 *  ADD A PROJECT
 *    1. Make a folder: /public/images/projects/<folder>/
 *         cover.jpg      background shown when hovering the name on /projects
 *         side.jpg       image beside the project details
 *         gallery/       stills for the scrolling gallery (01.jpg, 02.jpg ...)
 *                        any images in here are picked up automatically
 *    2. Copy the `_template` block below into `projects` (list order = order
 *       on /projects) and fill it in. Delete optional bits you don't need.
 *    3. `npm run dev` to preview, then push to publish.
 *
 *  TEXT: `html` fields take simple HTML so the bold/italic styling matches:
 *    <p>…</p> paragraph   <strong>bold</strong>   <em>italic</em>   <br> new line
 *    <ol><li><p>…</p></li></ol> numbered list   <a href="…">link</a>
 *
 *  YOUTUBE IDS: the 11 characters after "watch?v=" in a YouTube link.
 * ============================================================================
 */

export type Video = {
  youtube?: string; // YouTube ID
  vimeo?: string; // Vimeo ID (use one or the other)
  title: string;
  /** Optional, helps Google list the video: "2026-10-27" and e.g. "PT8M26S" (8 min 26 s) */
  uploadDate?: string;
  duration?: string;
};

export type Project = {
  /** URL of the page. Same as the old Squarespace URL, don't change it after launch. */
  path: string;
  /** folder name inside /public/images/projects/ */
  folder: string;
  /** name on /projects */
  title: string;
  /** browser tab title */
  pageTitle: string;
  /** one or two sentences for Google results */
  summary: string;

  /** maroon band at the top with the main video */
  hero: {
    label?: string; // small heading above the video (optional)
    video: Video;
    /** full = widest, large, medium, vertical = 9:16 */
    size: "full" | "large" | "medium" | "vertical";
    /** gap above the video in grid rows when there's no label (default 2) */
    top?: 1 | 2;
  };

  /** white section: side image + details */
  info: {
    /** default = narrow image left. wide = big landscape image. square = square image */
    layout?: "default" | "wide" | "square";
    media: { image: string } | { youtube: string; title: string; vertical?: boolean };
    titleLabel: string; // e.g. "CLIENT"
    title: string;
    /** true = title sits on the same line as its label */
    titleInline?: boolean;
    rows: { label: string; html: string }[];
  };

  /** extra sections after the details, in order */
  sections: Section[];
};

export type Section =
  /** maroon: video on the left, text on the right, repeated. Optional grid of videos after. */
  | { type: "videoRows"; items: { video: Video; html: string }[]; grid?: { heading: string; columns: 2 | 3 | 4; videos: Video[] } }
  /** maroon: heading + grid of videos */
  | { type: "videoGrid"; heading: string; columns: 2 | 3 | 4; videos: Video[] }
  /** black: heading + one big video */
  | { type: "fullFilm"; heading: string; video: Video }
  /** white: two looping 9:16 clips either side of an image (Clutch Glue) */
  | { type: "mediaTrio"; left: string; center: string; right: string };

/* ----------------------------------------------------------------------------
 *  _template: copy this into the list below. It is never shown on the site.
 * ------------------------------------------------------------------------- */
export const _template: Project = {
  path: "/new-project",
  folder: "new-project",
  title: "New Project",
  pageTitle: "New Project",
  summary: "One or two sentences about the project.",
  hero: { video: { youtube: "XXXXXXXXXXX", title: "Video title" }, size: "full" },
  info: {
    media: { image: "side.jpg" },
    titleLabel: "CLIENT",
    title: "CLIENT NAME",
    titleInline: true,
    rows: [
      { label: "PROJECT", html: "<p><strong>Campaign name</strong></p>" },
      { label: "SCOPE", html: "<p>What we were asked to do.</p>" },
      { label: "DELIVERABLES", html: "<p><strong>Video Asset:</strong> 1min, 16:9 and 9:16<br><strong>Usage: </strong>Social Media Asset</p>" },
    ],
  },
  sections: [
    // { type: "videoGrid", heading: "More from the campaign", columns: 3, videos: [{ youtube: "XXXXXXXXXXX", title: "Cut 1" }] },
  ],
};

/* ----------------------------------------------------------------------------
 *  LIVE PROJECTS (order here = order on /projects)
 * ------------------------------------------------------------------------- */
export const projects: Project[] = [
  {
    path: "/chaortic",
    folder: "chaortic",
    title: "Chaortic",
    pageTitle: "Chaortic",
    summary: "An award winning, underground surf film. Winner of Best Experimental Film at the Byron Bay International Film Festival 2026, filmed in Sydney and Nias, West Sumatra.",
    hero: {
      label: "CHAORTIC ~ Official Trailer 2026",
      video: {
        youtube: "c9rEPBUmKW8",
        title: "Chaortic ~ Official Trailer 2026",
        uploadDate: "2026-11-30",
        duration: "PT25S",
      },
      size: "large",
    },
    info: {
      media: {
        youtube: "dIP_HeZo5TU",
        title: "Chaortic ~ Poster",
        vertical: true,
      },
      titleLabel: "SHORT FILM",
      title: "CHAORTIC",
      titleInline: false,
      rows: [
        {
          label: "PROJECT",
          html: "<p>Chaortic is an <strong>award winning <em>‘Best Experimental’ </em>surf film.</strong><br>Screening locally in 2026 at Cronulla, Sydney and at the Byron Bay Film Festival.</p>",
        },
        {
          label: "synopsis",
          html: "<p>Chaortic is an experimental surf film exploring the knife’s edge between chaos and order. Following an unknown protagonist, viewers are immersed into the world of dualities, always flowing from one to the other ~ never static.</p>",
        },
        {
          label: "SCOPE",
          html: "<p>Filming took place in <strong><em>Sydney, Australia </em></strong>and <strong><em>Nias, West Sumatra</em>.</strong><br>With a run time of 8 minutes, this short film deeply inspires and evokes emotion in it’s viewers.</p>",
        },
        {
          label: "TIMELINE",
          html: "<p><strong><em>Filming: </em></strong>August → November, 2025<br><strong><em>Editing:</em></strong> November, 2025 →January, 2026<br><strong><em>Sydney Premiere:</em></strong> March, 2026<br><strong><em>Byron Bay Film Festival: </em></strong>October, 2026</p>",
        },
      ],
    },
    sections: [
      {
        type: "fullFilm",
        heading: "FULL FILM",
        video: {
          youtube: "dh96uYElOKA",
          title: "Chaortic ~ An Experimental Short Film",
          uploadDate: "2026-10-27",
          duration: "PT8M26S",
        },
      },
    ],
  },
  {
    path: "/the-plastic-country",
    folder: "the-plastic-country",
    title: "The Plastic Country",
    pageTitle: "The Plastic Country",
    summary: "THE PLASTIC COUNTRY is a feature length documentary exposing Australia's hidden relationship with plastic. Cinematography, photography, audio and master edit by Attuned Films.",
    hero: {
      label: "OFFICIAL TRAILER 2026",
      video: {
        youtube: "H0TKucObwLE",
        title: "The Plastic Country ~ Official Trailer 4K",
        uploadDate: "2026-10-25",
        duration: "PT52S",
      },
      size: "medium",
    },
    info: {
      media: {
        image: "side.jpg",
      },
      titleLabel: "FEATURE LENGTH DOCUMENTARY",
      title: "The plastic country",
      titleInline: false,
      rows: [
        {
          label: "SYNOPSIS",
          html: "<p>THE PLASTIC COUNTRY is an urgent documentary <strong>exposing Australia’s hidden relationship with plastic</strong> and the growing <strong>consequences for our health</strong>, wildlife and environment.<br><br>The film travels from remote beaches covered in plastic to supermarket aisles, city waterways, wildlife hospitals and the halls of Parliament. This documentary reveals a crisis hiding in plain sight and asks a critical question: can Australia turn the tide on plastic?<br><br><strong><em>FIND OUT MORE</em>:</strong> <a href=\"https://www.theplasticcountry.com/\">https://www.theplasticcountry.com/</a></p>",
        },
        {
          label: "SCOPE",
          html: "<p>We covered majority of the production from on-location <strong>cinematography</strong>, <strong>photography</strong> and <strong>audio</strong> to building the <strong>master edit</strong> from scratch.<br>Producing the final product as a full feature length film, with a <strong>run time of 1:08hrs.</strong></p>",
        },
        {
          label: "TIMELINE",
          html: "<p><strong><em>Filming: </em></strong>August 2024→ July, 2026<br><strong><em>Editing:</em></strong> March, 2025 →July, 2026<br><strong><em>Sydney Premiere:</em></strong> July, 2026<br>Since the global premiere, The Plastic Country has <strong><em>screened at 94 different venues, </em></strong><em>screening all across Australia.</em></p>",
        },
      ],
    },
    sections: [
      {
        type: "fullFilm",
        heading: "FULL FILM",
        video: {
          youtube: "AU5e90uGo5A",
          title: "THE PLASTIC COUNTRY | Full Documentary",
          uploadDate: "2026-09-12",
          duration: "PT1H8M6S",
        },
      },
    ],
  },
  {
    path: "/fatboy",
    folder: "fatboy",
    title: "Fatboy",
    pageTitle: "Fatboy",
    summary: "Commercial campaigns, tutorials and event coverage for Fatboy Bikes, including WSL broadcast commercials for the 2026 Australian Tour.",
    hero: {
      label: "WSL Commercial for Fatboy bikes",
      video: {
        youtube: "FdKo5J1EvxY",
        title: "Fatboy Bikes ~ Harlem",
      },
      size: "full",
    },
    info: {
      media: {
        image: "side.jpg",
      },
      titleLabel: "client",
      title: "fatboy bikes",
      titleInline: false,
      rows: [
        {
          label: "PROJECT",
          html: "<p><strong>Commercial Campaigns, Tutorials, Event Coverage</strong></p>",
        },
        {
          label: "SCOPE",
          html: "<p><strong>Since 2024</strong>, we have worked closely with Fatboy Bikes to help<strong> elevate their online visual brand.</strong></p>",
        },
        {
          label: "DELIVERABLES",
          html: "<p>Working on a series of different works for the brand, from filming commercial campaigns for usage on the <strong>WSL touring adverts</strong> to filming <strong>Bike Assembly Tutorials</strong>, to coverage for their famous <strong>events</strong>. </p>",
        },
      ],
    },
    sections: [
      {
        type: "videoRows",
        items: [
          {
            video: {
              youtube: "tpPgFVlBk70",
              title: "Fatboy Bikes ~ Scrambler",
            },
            html: "<h2>Commercial Campaign</h2><p>Delivering highly energetic, short 15 second video assets for the brand’s commercial use during the 2026 WSL Australian Tour.<br>Screened live on broadcast worldwide.</p>",
          },
          {
            video: {
              youtube: "ZTTSx7i34u8",
              title: "Fatboy Bikes ~ Tutorials",
            },
            html: "<h2>Tutorials</h2><p>We’ve delivered 3x rounds of tutorials for Fatboy Bikes.<br>Delivering series of information rich videos for the brand’s users to watch via YouTube.</p>",
          },
          {
            video: {
              youtube: "d5cjSOzI7HE",
              title: "Kipp Caddy . Fatboy . Ripcurl Film Launch",
            },
            html: "<h2>Event Coverage</h2><p>We’ve had the pleasure to be brought in to capture the energy and DNA of Fatboy.</p><p>Capturing select events from Kipp Caddy’s ‘Desensitised’ Surf Film Premiere, Ritual Visions ‘Ritualistic Tendencies’ to capturing the full live set performed by the Terrys. </p>",
          },
        ],
        grid: {
          heading: "More by us",
          columns: 4,
          videos: [
            {
              youtube: "Is33IiwqTvs",
              title: "The Terrys Live at Fatboy Bikes Warehouse",
            },
            {
              youtube: "jwHvukg1d4Y",
              title: "FATBOY RADIO SESSION 4 CASUAL P",
            },
            {
              youtube: "M5BMm7DFDDE",
              title: "FATBOY EBIKES Tutorial Trailer #1",
            },
            {
              youtube: "TelJgZJfvoE",
              title: "Rhys & Ryan talk about the Fatboy V3",
            },
          ],
        },
      },
    ],
  },
  {
    path: "/acciona",
    folder: "acciona",
    title: "Acciona",
    pageTitle: "Acciona",
    summary: "Turbine Made Campaign 2026 for ACCIONA Energía: three films documenting 100% recycled turbine blade surfboard fins.",
    hero: {
      video: {
        youtube: "xFOZwHOAQao",
        title: "Battle Tested ~ Turbine Made Fins. Featuring Darcy Crump",
      },
      size: "full",
      top: 1,
    },
    info: {
      media: {
        image: "side.jpg",
      },
      titleLabel: "CLIENT",
      title: "ACCIONA ENERGÍA",
      titleInline: true,
      rows: [
        {
          label: "PROJECT",
          html: "<p><strong>Turbine Made Campaign 2026</strong></p>",
        },
        {
          label: "SCOPE",
          html: "<p>We were tasked to <strong>capture and document </strong>the process of the <strong>Turbine Made Initiative</strong> by ACCIONA Energía. Following their initiative to innovate and repurpose decommissioned wind turbine blades. </p><p>With the core item for this campaign being <strong>100% Recycled Turbine Blade Surf Board Fins.</strong></p>",
        },
        {
          label: "DELIVERABLES",
          html: "<p>We were commissioned to handle the <strong>production of 3 films</strong> for this project.</p><ol><li><p><strong>The Launch Campaign</strong> (30 second campaign video for wide-spread marking use).</p></li><li><p><strong>Built Different </strong>(3min deep dive into the fin shaper - Banjo Hunt, story and process).</p></li><li><p><strong>Battle Tested </strong>(12min short documentary following Pro Surfer Darcy Crump as he refines the fins and tests their durability at the 2026 Australia Board riders Battle).</p></li></ol>",
        },
        {
          label: "TIMELINE",
          html: "<p><strong><em>Filming: </em></strong>February 2026, 10 days of production across 3 weeks<br><strong><em>Editing:</em></strong> March, 2026</p>",
        },
      ],
    },
    sections: [
      {
        type: "videoGrid",
        heading: "The campaign continues…",
        columns: 2,
        videos: [
          {
            youtube: "AVMadG-UdCw",
            title: "These Fins Are Turbine Made | ACCIONA × Bolero Surf",
          },
          {
            youtube: "rdlmB-HOysI",
            title: "Australian Made Surf Fins built from Retired Turbine Blades",
          },
        ],
      },
    ],
  },
  {
    path: "/pont-3-/-sydney-marathon",
    folder: "sydney-marathon",
    title: "Pont 3 / Sydney Marathon",
    pageTitle: "Pont 3 / Sydney Marathon",
    summary: "Commercial campaigns, event coverage and info rich content for the TCS Sydney Marathon with Pont 3, 2024 to 2026.",
    hero: {
      video: {
        youtube: "EhGVF8mGNao",
        title: "TCS Sydney Marathon ~ Event Info Series 2026",
      },
      size: "full",
    },
    info: {
      media: {
        image: "side.jpg",
      },
      titleLabel: "CLIENT",
      title: "TCS SYDNEY MARATHON",
      titleInline: true,
      rows: [
        {
          label: "PROJECT",
          html: "<p><strong>Commercial Campaigns, Event Coverage </strong>and<strong> Info Rich Content</strong></p>",
        },
        {
          label: "SCOPE",
          html: "<p>From 2024 → 2026, we have had the pleasure of working closely with Pont 3 at TCS Sydney Marathon to help create a variety of content.</p>",
        },
        {
          label: "DELIVERABLES",
          html: "<p>We have covered the <strong>production of video assets </strong>for the following campaigns.</p><ul><li><p>Sydney Marathon Event Day ~ Finish Line Coverage (VNR)</p></li><li><p>Apparel Running Commercial</p></li><li><p>The Event Info Series (2024-26)</p></li><li><p>Information Rich Content (GO IT Challenge)</p></li></ul>",
        },
      ],
    },
    sections: [
      {
        type: "videoRows",
        items: [
          {
            video: {
              youtube: "CXv00mXQpxQ",
              title: "SHOP THE DROP: Official ASICS x TCS Sydney Marathon 2026 Training Range",
            },
            html: "<h2>Official asics x tcs sydney marathon</h2><p>The 2026 TCS Sydney Marathon ASICS Training Range.</p>",
          },
          {
            video: {
              youtube: "qcG8hdxuZ-g",
              title: "TCS Sydney Marathon ~ GO IT CHALLENGE",
            },
            html: "<h2>GO IT CHALLENGE</h2><p>An educational challenge inspiring students to use technology and <br>innovation to shape the future of marathons.</p>",
          },
          {
            video: {
              youtube: "QjSVmWcbBiY",
              title: "TCS Sydney Marathon ~ Event Info Series 2025 2/4",
            },
            html: "<h2>EVENT INFO SERIES ~ 2025</h2><p>A series of informative videos guiding runners through key event details, <br>race preparation and what to expect on marathon weekend.</p>",
          },
          {
            video: {
              youtube: "9Lwf0l7tosA",
              title: "TCS Sydney Marathon ~ Event Info Series 2024 3/4",
            },
            html: "<h2>EVENT INFO SERIES ~ 2024</h2><p>A video series delivering essential event information, helping runners prepare for <br>race day and navigate the TCS Sydney Marathon experience.</p>",
          },
        ],
        grid: {
          heading: "Extended campaign assets",
          columns: 3,
          videos: [
            {
              youtube: "9dgq_fVKbIE",
              title: "TCS Sydney Marathon ~ Event Info Series 2025 1/4",
            },
            {
              youtube: "yVn9s06ISYI",
              title: "TCS Sydney Marathon ~ Event Info Series 2025 3/4",
            },
            {
              youtube: "5CiNz8iTf7c",
              title: "TCS Sydney Marathon ~ Event Info Series 2025 4/4",
            },
            {
              youtube: "Ra6TnIsETQ0",
              title: "TCS Sydney Marathon ~ Event Info Series 2024 4/4",
            },
            {
              youtube: "x1mTRBZFo18",
              title: "TCS Sydney Marathon ~ Event Info Series 2024 1/4",
            },
            {
              youtube: "-T08_gDXPcc",
              title: "TCS Sydney Marathon ~ Event Info Series 2024 2/4",
            },
          ],
        },
      },
    ],
  },
  {
    path: "/bolero-x-jimmy-surfboards",
    folder: "bolero-jimmy-surfboards",
    title: "Bolero / Jimmy Surfboards",
    pageTitle: "Bolero x Jimmy Surfboards",
    summary: "Cinematography and editing for Bolero and Jimmy Surfboards, featuring team rider Cameron Staunton.",
    hero: {
      video: {
        youtube: "KiGw9qEjPcQ",
        title: "Cameron Staunton - Team Rider . Jimmy Surfboards and Bolero Fins",
      },
      size: "full",
    },
    info: {
      media: {
        image: "side.jpg",
      },
      titleLabel: "client",
      title: "Bolero / Jimmy Surfboards",
      titleInline: false,
      rows: [
        {
          label: "PROJECT",
          html: "<p><strong>Team Rider: </strong>Cameron Staunton</p>",
        },
        {
          label: "SCOPE",
          html: "<p><strong>Cinematography</strong> and <strong>Editing</strong>. <br>Capturing Cameron in his element, surfing with style on a Jimmy Surfboards Custom, with a Bolero Fin.</p>",
        },
        {
          label: "DELIVERABLES",
          html: "<p><strong>Video Asset:</strong> 1min, 16:9 and 9:16<br><strong>Usage: </strong>Social Media Asset</p>",
        },
      ],
    },
    sections: [],
  },
  {
    path: "/clutch-glue",
    folder: "clutch-glue",
    title: "Clutch Glue",
    pageTitle: "Clutch Glue",
    summary: "How-To-Video 2026 for Clutch Glue: cinematography and editing capturing the brand's aesthetic and product uses.",
    hero: {
      video: {
        youtube: "fMAeJi18mkg",
        title: "Clutch Glue ~ How-To-Video",
      },
      size: "full",
    },
    info: {
      layout: "square",
      media: {
        image: "side.jpg",
      },
      titleLabel: "client",
      title: "Clutch Glue",
      titleInline: false,
      rows: [
        {
          label: "PROJECT",
          html: "<p><strong>How-To-Video </strong>~ 2026</p>",
        },
        {
          label: "SCOPE",
          html: "<p><strong>Cinematography</strong> and <strong>Editing</strong>. <br>Tasked to capture the aesthetic of Clutch Glue’s brand identity, whilst clearly explaining the many different applications and uses for their product.</p>",
        },
        {
          label: "DELIVERABLES",
          html: "<p><strong>Video Asset:</strong> 1-2min, 16:9 and 9:16<br><strong>Usage: </strong>Website Banner, Social Media Asset</p>",
        },
      ],
    },
    sections: [
      {
        type: "mediaTrio",
        left: "/videos/clutch-glue-1.mp4",
        center: "feature.jpg",
        right: "/videos/clutch-glue-2.mp4",
      },
    ],
  },
  {
    path: "/wicked-global-premiere",
    folder: "wicked-global-premiere",
    title: "Wicked Global Premiere",
    pageTitle: "Wicked Global Premiere",
    summary: "Red carpet event highlights from the Australian premiere of WICKED, starring Cynthia Erivo and Ariana Grande.",
    hero: {
      video: {
        youtube: "36Ekg8bTXoI",
        title: "Wicked Premiere Australia Sydney",
      },
      size: "full",
    },
    info: {
      layout: "wide",
      media: {
        image: "side.jpg",
      },
      titleLabel: "client",
      title: "WICKED",
      titleInline: true,
      rows: [
        {
          label: "project",
          html: "<p><strong>Australian Premiere</strong> for the<strong> </strong>Hollywood Blockbuster… <strong>WICKED. </strong><br>Starring Cynthia Erivo, Ariana Grande, Jeff Goldblum and Jonathan Bailey.</p>",
        },
        {
          label: "SCOPE",
          html: "<p>We were engaged to capture <strong>event highlights </strong>for the<strong> red carpet</strong> premiere. With focus on the A-lister Celebrity presence.</p>",
        },
        {
          label: "Deliverables",
          html: "<p><strong>Video Asset:</strong> RAW footage delivered to production team.<br><strong>Usage: </strong>Social Media Assets.</p>",
        },
      ],
    },
    sections: [],
  },
  {
    path: "/apoma-rings",
    folder: "apoma-rings",
    title: "Apoma Rings",
    pageTitle: "Apoma Rings",
    summary: "Craftmanship ~ The Ring: a 9:16 film presenting Apoma Rings' ring making process.",
    hero: {
      video: {
        youtube: "AVv54fFpOww",
        title: "Apoma Rings ~ Signature Ring",
      },
      size: "vertical",
      top: 1,
    },
    info: {
      media: {
        image: "side.jpg",
      },
      titleLabel: "CLIENT",
      title: "Apoma rings",
      titleInline: true,
      rows: [
        {
          label: "PROJECT",
          html: "<p><strong>Craftmanship ~ The Ring</strong></p>",
        },
        {
          label: "SCOPE",
          html: "<p>Aesthetically capture and present the <strong>ring making process</strong> in a way which aligns with Apoma Rings aesthetic.</p>",
        },
        {
          label: "DELIVERABLES",
          html: "<p><strong>Video Asset:</strong> 1:30min, 9:16<br><strong>Usage: </strong>Social Media Asset</p>",
        },
      ],
    },
    sections: [],
  },
  {
    path: "/melrose-park",
    folder: "melrose-park",
    title: "Melrose Park / Sekisui",
    pageTitle: "Melrose Park",
    summary: "Cinematography for the Melrose Park / Sekisui House lifestyle and living campaign, produced by Frost Collective.",
    hero: {
      video: {
        youtube: "Q7twFwCEB64",
        title: "MELROSE PARK Awareness Campaign",
      },
      size: "full",
    },
    info: {
      media: {
        image: "side.jpg",
      },
      titleLabel: "CLIENT",
      title: "melrose park / Sekisui house",
      titleInline: true,
      rows: [
        {
          label: "PROJECT",
          html: "<p><strong>Lifestyle</strong> <strong>and Living</strong> <strong>Campaign</strong> ~ Melrose Park</p>",
        },
        {
          label: "SCOPE",
          html: "<p>Produced by Frost Collective, Attuned Films was commissioned to <strong>handle the cinematography </strong>alongside photographer @AlexandrenaParker</p>",
        },
        {
          label: "DELIVERABLES",
          html: "<p>The final home for the campaign video included <strong>billboards</strong>, and <strong>website presentation.</strong><br><a href=\"https://www.sekisuihouse.com.au/melrose-park/home/\"><strong>Check out more here</strong></a></p>",
        },
      ],
    },
    sections: [],
  },
  {
    path: "/pont-3-/-harbour-10km",
    folder: "harbour-10km",
    title: "Pont 3 / Harbour 10km",
    pageTitle: "Pont 3 / Harbour 10km",
    summary: "Harbour 10km brand awareness campaign: four highly stylised 20 second video assets for Pont 3.",
    hero: {
      video: {
        youtube: "OjnxFTIBb1I",
        title: "Harbour 10. Brand Awareness Campaign 1/4",
      },
      size: "full",
    },
    info: {
      media: {
        image: "side.jpg",
      },
      titleLabel: "CLIENT",
      title: "PONT 3 / HARBOUR 10KM",
      titleInline: true,
      rows: [
        {
          label: "PROJECT",
          html: "<p><strong>Harbour 10km Brand Awareness Campaign</strong></p>",
        },
        {
          label: "SCOPE",
          html: "<p>For this campaign the client wanted to <strong>establish their brand</strong> identity in the<strong> running scene</strong>. With inspiration from running brand aesthetics the<strong> likes of Nike and Adidas,</strong> we leant hard into the grade and sound scape.</p>",
        },
        {
          label: "DELIVERABLES",
          html: "<p>We delivered <strong>4x </strong>finished <strong>20 second highly stylised video assets</strong></p>",
        },
      ],
    },
    sections: [
      {
        type: "videoGrid",
        heading: "The rest of the campaign",
        columns: 3,
        videos: [
          {
            youtube: "gYxWkY7zl-I",
            title: "Harbour 10. Brand Awareness Campaign 2/4",
          },
          {
            youtube: "az3FfYEI_L8",
            title: "Harbour 10. Brand Awareness Campaign 3/4",
          },
          {
            youtube: "Mpg6Qk3se9U",
            title: "Harbour 10. Brand Awareness Campaign 4/4",
          },
        ],
      },
    ],
  },
  {
    path: "/ride-to-give-/-fdc",
    folder: "ride-to-give",
    title: "Ride To Give / FDC",
    pageTitle: "Ride To Give / FDC",
    summary: "Photography and cinematography following the FDC Ride To Give charity bike ride across rural NSW each year.",
    hero: {
      video: {
        vimeo: "1250961374",
        title: "FDC Ride To Give 2026",
      },
      size: "full",
    },
    info: {
      media: {
        image: "side.jpg",
      },
      titleLabel: "CLIENT",
      title: "FDC ~ RIDE TO GIVE",
      titleInline: true,
      rows: [
        {
          label: "PROJECT",
          html: "<p><strong>Ride To Give Charity Bike Ride</strong></p>",
        },
        {
          label: "SCOPE",
          html: "<p>Each year we have the pleasure of working with the team at Ride To Give to follow their pelotons across rural NSW as they ride 500km over 3 days to raise money for kids in the country.</p>",
        },
        {
          label: "DELIVERABLES",
          html: "<p>Each year we cover the entire ride’s photography and cinematography. <br>Delivering the following,</p><ol><li><p><strong>Full Event Recap</strong> (Documentary Style - 6min).</p></li><li><p><strong>Event Photography </strong>(3 days)</p></li></ol>",
        },
      ],
    },
    sections: [
      {
        type: "videoRows",
        items: [
          {
            video: {
              youtube: "RPrLx02Eqb4",
              title: "Ride To Give 2025 . Charity Event",
            },
            html: "<h2>FDC ~ RIDE TO GIVE 2025</h2><p><strong>Dubbo • Forbes • Temora • Leeton</strong></p><p>The 2025 Ride to Give charity ride saw 62 riders cycle from Dubbo to Leeton, raising a record-breaking $561,436 for charity partners Boys to the Bush, BackTrack Youth Works, and local community causes along the way. </p>",
          },
          {
            video: {
              youtube: "i5HInRqxY6c",
              title: "Ride To Give 2024 . Charity Bike Ride Event . Australia",
            },
            html: "<h2>FDC ~ RIDE TO GIVE 2024</h2><p><strong>Young • Yass • Goulburn • Canberra</strong></p><p>Ride to Give riders raised an incredible $415,555 for our giving partner, Boys to the Bush (BttB). Covering 485km from Young to Canberra, we were able to donate an additional $30,000 to regional communities along the route.</p>",
          },
          {
            video: {
              youtube: "K6HwGVN50Ww",
              title: "'Ride To Give' FDC . 2023 Charity Bike Ride . Highlight Video",
            },
            html: "<h2>FDC ~ RIDE TO GIVE 2023</h2><p><strong>Armidale • Tamworth • Bingara • Armidale</strong><br>Ride to Give raised $534,000 for our two remarkable charity partners, BackTrack Youth Works and The Tie Dye Project as well as supporting a number of local schools and community groups across regional NSW.</p>",
          },
          {
            video: {
              youtube: "lCnMcDg1vLA",
              title: "FDC Ride To Give ~ Backtrack",
            },
            html: "<h2>FDC ~ RIDE TO GIVE / BACKTRACK</h2><p>A unique story showcasing the impact of funds raised by Ride To Give, <br>and the effect it has on the boys at Backtrack. </p>",
          },
        ],
      },
    ],
  },
];

/* Helpers used by the pages. */
export const projectDir = (p: Project) => `/images/projects/${p.folder}`;
export const projectCover = (p: Project) => `${projectDir(p)}/cover.jpg`;
export const getProjectByPath = (path: string) => projects.find((p) => p.path === path);
