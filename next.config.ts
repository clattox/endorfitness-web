import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://endorfitness.cl",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "font-src 'self' https://fonts.gstatic.com",
      "img-src 'self' data: blob: https:",
      "connect-src 'self' https://*.supabase.co wss://*.supabase.co",
      "frame-src 'self'",
      "frame-ancestors 'self'",
    ].join("; "),
  },
];

const studioSecurityHeaders = [
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://endorfitness.cl https://*.sanity.io https://*.sanity.build https://*.sanity-cdn.com",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://*.sanity.io",
      "font-src 'self' https://fonts.gstatic.com https://*.sanity.io",
      "img-src 'self' data: blob: https:",
      "connect-src 'self' https://*.supabase.co wss://*.supabase.co https://*.sanity.io https://*.sanity.build wss://*.sanity.io wss://*.sanity.build https://*.api.sanity.io https://api.sanity.io https://apicdn.sanity.io https://*.sanity-cdn.com wss://*.sanity-cdn.com",
      "frame-ancestors 'self'",
      "worker-src 'self' blob:",
    ].join("; "),
  },
];

const nextConfig: NextConfig = {
  images: {
    unoptimized: false,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
        port: '',
        pathname: '/images/**',
      },
    ],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
      {
        source: "/studio",
        headers: studioSecurityHeaders,
      },
      {
        source: "/studio/:path*",
        headers: studioSecurityHeaders,
      },
    ];
  },
  async redirects() {
    return [
      // TODO: cambiar destination a https://dojocañete.cl cuando el dominio esté conectado
      {
        source: '/dojo-ichigeki',
        destination: 'https://dojo-ichigeki-web.vercel.app',
        permanent: false, // dejar en false (307) hasta que el dominio final esté conectado; luego cambiar a true (301)
      },
      {
        source: '/dojo-ichigeki/karate',
        destination: 'https://dojo-ichigeki-web.vercel.app/karate',
        permanent: false,
      },
      {
        source: '/dojo-ichigeki/kickboxing',
        destination: 'https://dojo-ichigeki-web.vercel.app/kickboxing',
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
