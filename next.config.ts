import type { NextConfig } from "next";

const config: NextConfig = {
  trailingSlash: true,
  poweredByHeader: false,
  agentRules: false,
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
    // Addresses the previous velolinemd.com used.
    const moved = {
      "/locations/": "/contact/",
      "/privacy/": "/privacy-policy/",
      "/services/revenue-cycle-support/": "/services/",
      "/services/credentialing-support/": "/services/credentialing-and-enrollment/",
      "/services/documentation-guidance/": "/services/auditing-and-compliance/",
      "/services/compliance-minded-review/": "/services/auditing-and-compliance/",
    };
    return Object.entries(moved).map(([source, destination]) => ({
      source,
      destination,
      permanent: true,
    }));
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
