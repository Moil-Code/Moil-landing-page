// @ts-check

const { getLoginUrl, getRegisterUrl } = require("./app/(en)/business/preview/previewClient");

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Do not advertise the framework in every response.
  poweredByHeader: false,
  reactStrictMode: true,
  experimental: {
    // One root layout per language (app/(en), app/es) leaves no app-wide root
    // for an unmatched URL; app/global-not-found.tsx answers those (404).
    globalNotFound: true,
  },
  typescript: {
    ignoreBuildErrors: process.env.NEXT_PUBLIC_IGNORE_BUILD_ERROR === "true",
  },
  eslint: {
    ignoreDuringBuilds: process.env.NEXT_PUBLIC_IGNORE_BUILD_ERROR === "true",
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 3600,
    // Testimonial headshots are served from Cloudinary — allow next/image
    // to optimize them (AVIF/WebP, responsive sizing, lazy loading).
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
        pathname: '/**',
      },
    ],
  },
  async redirects() {
    return [
      // Search Console, Sep 2026: every page was reachable on BOTH hosts.
      // https://moilapp.com served a 200 copy of the whole site (only
      // http:// was redirected, by nginx), so Google filed each apex URL as
      // "Alternate page with proper canonical tag" and split crawl budget
      // across two copies. The canonical host is www (baseUrl.tsx); anything
      // that reaches this app on the apex is sent there permanently. Nginx
      // should do the same one hop earlier — this is the fallback that ships
      // with the code and cannot be forgotten on a new server.
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'moilapp.com' }],
        destination: 'https://www.moilapp.com/:path*',
        permanent: true,
      },
      // Retired comparison pages (Aug 2026). `bilingual-local-shop` baked the
      // "shop" wording into a URL; `moil-vs-claude` was a near-duplicate of the
      // ChatGPT page, which is the scaled-content pattern we are moving away from.
      {
        source: '/compare/bilingual-local-shop',
        destination: '/compare/moil-vs-buffer',
        permanent: true,
      },
      {
        source: '/compare/moil-vs-claude',
        destination: '/compare/moil-vs-chatgpt',
        permanent: true,
      },
      // /marketing was a second, older sell of the same product (Content360 /
      // "Moil Services") whose copy contradicted /business on what $25 buys.
      // Retired 2026-09-05 (plan WS5.1, decision D3): one product, one page.
      {
        source: '/marketing',
        destination: '/business',
        permanent: true,
      },
      // Historical malformed URL reported by Search Console. It is an obvious
      // typo of the retired /marketing route, so preserve any external signal
      // instead of leaving Google on a permanent 404.
      {
        source: '/marketing!!',
        destination: '/business',
        permanent: true,
      },
      {
        source: '/es/marketing',
        destination: '/es/business',
        permanent: true,
      },
      // Fix 2.6: 301 redirects for dead pages that are actively linked internally
      // and appear in GSC as 404 crawl errors
      {
        source: '/home',
        destination: '/business',
        permanent: true,
      },
      {
        source: '/en',
        destination: '/business',
        permanent: true,
      },
      {
        source: '/en/',
        destination: '/business',
        permanent: true,
      },
      {
        source: '/es',
        destination: '/es/business',
        permanent: true,
      },
      {
        source: '/es/',
        destination: '/es/business',
        permanent: true,
      },
      {
        source: '/compare/moil-vs-chatgp',
        destination: '/compare/moil-vs-chatgpt',
        permanent: true,
      },
      // SEO: crawlable login/register paths on the landing domain that
      // 301 to the app origin. NEXT_PUBLIC_REGISTER_ORIGIN overrides;
      // unset stays production so www is unchanged if the env is missing.
      {
        source: '/business/login',
        destination: getLoginUrl(),
        permanent: true,
      },
      {
        source: '/business/register',
        destination: getRegisterUrl(),
        permanent: true,
      },
      {
        source: '/candidate/login',
        destination: 'https://employee-beta.moilapp.com/login',
        permanent: true,
      },
      {
        source: '/candidate/register',
        destination: 'https://employee-beta.moilapp.com/register',
        permanent: true,
      },
    ]
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            // Framework fingerprint removed below via poweredByHeader:false;
            // this policy set is the enforced minimum that cannot break the
            // page: it only constrains framing, plugins and <base>. Script
            // sources are measured first (see the Report-Only header) because
            // the site loads inline JSON-LD, the theme restore, and — after
            // consent — GA4, Clarity, the FB pixel, Apollo, Google Translate
            // and Maps; enforcing script-src blind would take one of them down
            // silently.
            key: 'Content-Security-Policy',
            value: "frame-ancestors 'self'; object-src 'none'; base-uri 'self'",
          },
          {
            key: 'Content-Security-Policy-Report-Only',
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com https://www.clarity.ms https://*.clarity.ms https://connect.facebook.net https://assets.apollo.io https://*.apollo.io https://translate.google.com https://translate.googleapis.com https://translate-pa.googleapis.com https://maps.googleapis.com",
              "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://www.gstatic.com",
              "img-src 'self' data: blob: https:",
              "font-src 'self' data: https://fonts.gstatic.com",
              "connect-src 'self' https://*.moilapp.com https://www.google-analytics.com https://*.analytics.google.com https://*.clarity.ms https://www.facebook.com https://*.apollo.io https://translate.googleapis.com https://maps.googleapis.com",
              "frame-src 'self' https://www.facebook.com https://www.googletagmanager.com",
              "form-action 'self' https://*.moilapp.com",
              // Optional: where violations are reported (no collector is
              // assumed; unset adds nothing). Still Report-Only. A value with
              // whitespace or ';' is ignored so it cannot add directives.
              ...(process.env.CSP_REPORT_URI && /^https:\/\/[^\s;,'"]+$/.test(process.env.CSP_REPORT_URI)
                ? [`report-uri ${process.env.CSP_REPORT_URI}`]
                : []),
            ].join('; '),
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            // HSTS, in response to the Aug 2026 Site Audit's "subdomains don't
            // support HSTS" notice.
            //
            // Read the scope carefully before relying on this. Per RFC 6797,
            // `includeSubDomains` covers subdomains OF THE HOST THAT SENT THE
            // HEADER. This app serves www.moilapp.com, so it covers
            // www.moilapp.com and *.www.moilapp.com — and nothing else.
            // blog / business / candidate.moilapp.com are SIBLINGS of www, not
            // subdomains of it, so this header does not reach them. An earlier
            // version of this comment claimed it did; it was wrong.
            //
            // Covering all of *.moilapp.com requires the header on the apex
            // `moilapp.com`, and the apex is a hosting-level redirect to www
            // (see src/common/constants/baseUrl.tsx), not a route in this app —
            // so that has to be added in nginx/hosting config, not here.
            // blog.moilapp.com sends its own via the Blog repo's vercel.json.
            // business and candidate still have none.
            //
            // `preload` is deliberately omitted: submitting to the browser
            // preload list is effectively irreversible and deserves its own
            // decision.
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains',
          },
        ],
      },
      {
        source: '/es',
        headers: [{ key: 'Content-Language', value: 'es' }],
      },
      {
        source: '/es/:path*',
        headers: [{ key: 'Content-Language', value: 'es' }],
      },
      {
        // Cache static assets aggressively
        source: '/(.*)\\.(png|jpg|jpeg|gif|svg|ico|woff|woff2)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        // Video and modern image formats (public/). They were served
        // `max-age=0`, so every visit re-downloaded the ~3 MB hero loops.
        // Most of these names are NOT versioned (footer_2.webp, card_bg_1.webp),
        // and a file replaced under the same name must reach visitors, so the
        // default is a day fresh, then revalidated (ETag) while a stale copy
        // keeps serving for a week.
        source: '/(.*)\\.(mp4|webm|webp|avif)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=86400, stale-while-revalidate=604800',
          },
        ],
      },
      {
        // ...except a VERSIONED name (hero-light-loop-v1.mp4,
        // bilingual-section-shader-v3.webp): a new version ships under a new
        // name, so the old URL never changes and can be cached for a year.
        // Listed after the rule above: for the same header key, the last
        // matching rule wins.
        source: '/(.*)-v(\\d+)\\.(mp4|webm|webp|avif)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },

  async rewrites() {
    // Same-origin /plan/preview → $PLAN_API_ORIGIN/plan/preview.
    // The magnet client always fetches relative /plan/preview. This
    // rewrite is the CORS-safe path. Fires when PLAN_API_ORIGIN (or
    // NEXT_PUBLIC_PLAN_API_ORIGIN as a leftover fallback) is set.
    // No model call lives here.
    const planOrigin = String(
      process.env.PLAN_API_ORIGIN || process.env.NEXT_PUBLIC_PLAN_API_ORIGIN || "",
    ).replace(/\/+$/, "");
    // The partnership form posts to /partners/inquiry, which Next serves from its
    // own /api/partner-inquiry handler. The host's nginx shares a name with the Moil
    // gateway and can send bare /api/* paths there, where this route does not exist
    // (the form answered 404). /partners/* always reaches this app.
    const own = [
      { source: "/partners/inquiry", destination: "/api/partner-inquiry" },
    ];
    if (!planOrigin) return own;
    return [
      ...own,
      {
        source: "/plan/preview",
        destination: `${planOrigin}/plan/preview`,
      },
      {
        source: "/plan/preview/:slug",
        destination: `${planOrigin}/plan/preview/:slug`,
      },
    ];
  },
  webpack: config => {
    config.resolve.fallback = { fs: false, net: false, tls: false };
    config.externals.push("pino-pretty", "lokijs", "encoding");
    return config;
  },
};

module.exports = nextConfig;
