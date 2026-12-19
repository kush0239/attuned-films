import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    root: __dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    formats: ["image/avif", "image/webp"],
    // YouTube poster frames for the click-to-load players
    remotePatterns: [{ protocol: "https", hostname: "i.ytimg.com", pathname: "/vi/**" }],
  },
  async redirects() {
    // Page URLs are identical to the old Squarespace site, so only the shop cart needs a redirect.
    return [{ source: "/cart", destination: "/", permanent: true }];
  },
};

export default nextConfig;
