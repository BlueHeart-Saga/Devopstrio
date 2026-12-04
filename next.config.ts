import type { NextConfig } from "next";
import path from "path";

import fs from "fs";

const srcFile = "C:\\Users\\mani\\.gemini\\antigravity\\brain\\8b832e29-763b-42c6-807d-39e2476e2aeb\\business_overview_lifestyle_1780987327074.png";
const destFile = path.resolve(__dirname, "public", "assets", "Home-page", "business-overview", "overview-lifestyle.png");

const weImagineImages = [
  { src: "biz_envisioning_life_1780989250315.png", dest: "biz-life.png" },
  { src: "sol_envisioning_life_1780989271635.png", dest: "sol-life.png" },
  { src: "arch_design_life_1780989290746.png", dest: "arch-life.png" },
  { src: "rapid_prototype_life_1780989309441.png", dest: "rapid-life.png" },
  { src: "mission_bg_1780990185031.png", dest: "mission-bg.png" },
  { src: "vision_bg_1780990204005.png", dest: "vision-bg.png" }
];

const ourSrc = "C:\\Users\\mani\\.gemini\\antigravity\\brain\\28b3bb03-4f36-4e1f-a274-983615f4fd03\\media__1780996390314.jpg";
const ourDest = path.resolve(__dirname, "public", "assets", "Home-page", "innovation-bg.jpg");

// Only copy local dev assets on the developer's machine (not in production builds)
if (process.env.NODE_ENV !== "production") {
  try {
    if (fs.existsSync(srcFile)) {
      fs.copyFileSync(srcFile, destFile);
    }
    if (fs.existsSync(ourSrc)) {
      fs.copyFileSync(ourSrc, ourDest);
    }
    weImagineImages.forEach((item) => {
      const fullSrc = path.join("C:\\Users\\mani\\.gemini\\antigravity\\brain\\8b832e29-763b-42c6-807d-39e2476e2aeb", item.src);
      const fullDest = path.resolve(__dirname, "public", "assets", "Home-page", item.dest);
      if (fs.existsSync(fullSrc)) {
        fs.copyFileSync(fullSrc, fullDest);
      }
    });
  } catch (e) {
    console.warn("Skipped local asset copy (dev-only):", e);
  }
}


const nextConfig: NextConfig = {
  compress: true,
  poweredByHeader: false,
  reactStrictMode: true,
  distDir: process.env.NODE_ENV === "development" ? ".next-dev" : ".next",
  experimental: {
    middlewareClientMaxBodySize: "150mb" as any,
    serverActions: {
      bodySizeLimit: "150mb",
    },
    optimizePackageImports: [
      "lucide-react",
      "react-icons",
      "framer-motion",
      "clsx",
      "tailwind-merge"
    ]
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "marketingstorein.blob.core.windows.net",
      },
      {
        protocol: "https",
        hostname: "*.blob.core.windows.net",
      },
      {
        protocol: "https",
        hostname: "devopstrio.co.uk",
      },
    ],
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 30, // 30 days
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  async headers() {
    return [
      {
        source: "/assets/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/webp/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/_next/static/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/workers/:path*",
        headers: [
          {
            key: "Content-Type",
            value: "application/javascript; charset=utf-8",
          },
          {
            key: "Access-Control-Allow-Origin",
            value: "*",
          },
        ],
      },
      {
        source: "/uploads/pdf/:path*",
        headers: [
          {
            key: "Content-Type",
            value: "application/pdf",
          },
          {
            key: "Content-Disposition",
            value: "inline",
          },
          {
            key: "Access-Control-Allow-Origin",
            value: "*",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/services/cybersecurity/security-assessment",
        destination: "/services/cybersecurity/security-assessment-services-uk",
        permanent: true,
      },
      {
        source: "/services/cybersecurity/cloud-security",
        destination: "/services/cybersecurity/cloud-security-services-in-uk",
        permanent: true,
      },
      {
        source: "/services/cybersecurity/vulnerability-management",
        destination: "/services/cybersecurity/vulnerability-management-services-uk",
        permanent: true,
      },
      // SEO & Legacy URL Permanent Redirects
      {
        source: "/industry-knowledge",
        destination: "/industries",
        permanent: true,
      },
      {
        source: "/knowledge",
        destination: "/insights",
        permanent: true,
      },
      {
        source: "/knowledge-base",
        destination: "/insights",
        permanent: true,
      },
      {
        source: "/industry",
        destination: "/industries",
        permanent: true,
      },
      {
        source: "/blog",
        destination: "/insights/blogs",
        permanent: true,
      },
      {
        source: "/blogs",
        destination: "/insights/blogs",
        permanent: true,
      },
      {
        source: "/case-study",
        destination: "/insights/case-studies",
        permanent: true,
      },
      {
        source: "/case-studies",
        destination: "/insights/case-studies",
        permanent: true,
      },
      {
        source: "/whitepaper",
        destination: "/insights/white-paper",
        permanent: true,
      },
      {
        source: "/whitepapers",
        destination: "/insights/white-paper",
        permanent: true,
      },
      {
        source: "/landing-zone",
        destination: "/ecosystem/landing-zone",
        permanent: true,
      },
      {
        source: "/accelerators",
        destination: "/ecosystem/accelerators",
        permanent: true,
      },
      {
        source: "/excellence",
        destination: "/ecosystem/excellence",
        permanent: true,
      },
      {
        source: "/saas-platforms",
        destination: "/ecosystem/platforms-solutions/saas-platforms",
        permanent: true,
      },
      {
        source: "/ecosystem/partnerships/gcp",
        destination: "/ecosystem/partnerships/google-cloud",
        permanent: true,
      },
      {
        source: "/ecosystem/technology-stack/cloud-native/serverless-computing",
        destination: "/ecosystem/technology-stack/cloud-native",
        permanent: true,
      },

      // SaaS Platforms Legacy Shortcuts
      {
        source: "/ecosystem/platforms-solutions/landingpage-homela",
        destination: "/ecosystem/platforms-solutions/saas-platforms/homela",
        permanent: false,
      },
      {
        source: "/ecosystem/platforms-solutions/landingpage-brio",
        destination: "/ecosystem/platforms-solutions/saas-platforms/brio",
        permanent: false,
      },
      {
        source: "/ecosystem/platforms-solutions/landingpage-esigniva",
        destination: "/ecosystem/platforms-solutions/saas-platforms/esigniva",
        permanent: false,
      },
      {
        source: "/landingpage-homela",
        destination: "/ecosystem/platforms-solutions/saas-platforms/homela",
        permanent: false,
      },
      {
        source: "/landingpage-brio",
        destination: "/ecosystem/platforms-solutions/saas-platforms/brio",
        permanent: false,
      },
      {
        source: "/landingpage-esigniva",
        destination: "/ecosystem/platforms-solutions/saas-platforms/esigniva",
        permanent: false,
      },
      {
        source: "/homela",
        destination: "/ecosystem/platforms-solutions/saas-platforms/homela",
        permanent: false,
      },
      {
        source: "/brio",
        destination: "/ecosystem/platforms-solutions/saas-platforms/brio",
        permanent: false,
      },
      {
        source: "/esigniva",
        destination: "/ecosystem/platforms-solutions/saas-platforms/esigniva",
        permanent: false,
      },
      {
        source: "/ecosystem/platforms-solutions/landingpage-prestivo",
        destination: "/ecosystem/platforms-solutions/saas-platforms/prestivo",
        permanent: false,
      },
      {
        source: "/landingpage-prestivo",
        destination: "/ecosystem/platforms-solutions/saas-platforms/prestivo",
        permanent: false,
      },
      {
        source: "/prestivo",
        destination: "/ecosystem/platforms-solutions/saas-platforms/prestivo",
        permanent: false,
      },
      {
        source: "/ecosystem/platforms-solutions/landingpage-caresuite",
        destination: "/ecosystem/platforms-solutions/saas-platforms/caresuite",
        permanent: false,
      },
      {
        source: "/landingpage-caresuite",
        destination: "/ecosystem/platforms-solutions/saas-platforms/caresuite",
        permanent: false,
      },
      {
        source: "/caresuite",
        destination: "/ecosystem/platforms-solutions/saas-platforms/caresuite",
        permanent: false,
      },
      {
        source: "/ecosystem/platforms-solutions/landingpage-justivon",
        destination: "/ecosystem/platforms-solutions/saas-platforms/justivon",
        permanent: false,
      },
      {
        source: "/landingpage-justivon",
        destination: "/ecosystem/platforms-solutions/saas-platforms/justivon",
        permanent: false,
      },
      {
        source: "/justivon",
        destination: "/ecosystem/platforms-solutions/saas-platforms/justivon",
        permanent: false,
      },
      {
        source: "/ecosystem/platforms-solutions/landingpage-humanex",
        destination: "/ecosystem/platforms-solutions/saas-platforms/humanex",
        permanent: false,
      },
      {
        source: "/landingpage-humanex",
        destination: "/ecosystem/platforms-solutions/saas-platforms/humanex",
        permanent: false,
      },
      {
        source: "/humanex",
        destination: "/ecosystem/platforms-solutions/saas-platforms/humanex",
        permanent: false,
      },
    ];
  },
  async rewrites() {
    const backendUrl = (process.env.NEXT_PUBLIC_API_URL || "https://mediahub-backend-docker-hgh6hzgacraqbhb2.southindia-01.azurewebsites.net").replace(/\/$/, "");
    return [
      {
        source: "/api/insights-proxy/api/:path*",
        destination: `${backendUrl}/api/:path*`,
      },
    ];
  },
};

export default nextConfig;
