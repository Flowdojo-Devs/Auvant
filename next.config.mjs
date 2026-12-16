const studioOrigin = process.env.NEXT_PUBLIC_SANITY_STUDIO_URL
  ? new URL(process.env.NEXT_PUBLIC_SANITY_STUDIO_URL, "http://localhost").origin
  : "";

// The site may only be framed by itself and by the Sanity Studio
// (needed for Presentation / visual editing).
const frameAncestors = ["'self'", "https://*.sanity.studio", studioOrigin]
  .filter(Boolean)
  .join(" ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: `frame-ancestors ${frameAncestors}` },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains",
  },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
    ],
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
