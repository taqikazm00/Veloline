import type { NextConfig } from "next";

const config: NextConfig = {
  trailingSlash: true,
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
  async redirects() {
    // The page's address before the site became Veloline MD.
    return [{ source: "/why-beeline/", destination: "/why-veloline/", permanent: true }];
  },
  async rewrites() {
    // The sitemap addresses the old WordPress site and its plugins used.
    return [
      { source: "/sitemap_index.xml", destination: "/sitemap.xml" },
      { source: "/wp-sitemap.xml", destination: "/sitemap.xml" },
    ];
  },
};

export default config;
