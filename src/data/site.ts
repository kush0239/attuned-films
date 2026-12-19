/**
 * SITE-WIDE DETAILS: contact details, socials and search-engine info.
 */
export const site = {
  name: "Attuned Films",
  legalName: "Attuned Films Pty Ltd",
  // Change this if the domain changes (no trailing slash)
  url: "https://www.attunedfilms.com.au",
  tagline: "Professional Video Production Services",
  description:
    "Producing high quality films and video content for a diverse range of clients within Australia and Worldwide. Attuned Films is led by award winning Director of Photography Declan Harding, based in Sydney, Australia.",
  email: "declan@attunedfilms.com.au",
  phoneDisplay: "(+61) 420 502 098",
  phoneE164: "+61420502098",
  location: { locality: "Sydney", region: "NSW", country: "AU", display: "Sydney, Australia" },
  founder: {
    name: "Declan Harding",
    jobTitle: "Director of Photography / Creative Director",
    image: "/images/site/declan.jpg",
  },
  socials: {
    youtube: "https://www.youtube.com/@attunedfilms/featured",
    instagram: "https://www.instagram.com/attunedfilms/",
    linkedin: "https://www.linkedin.com/in/declan-harding-837baa272/",
  },
  areaServed: ["Sydney", "New South Wales", "Australia"],
} as const;
