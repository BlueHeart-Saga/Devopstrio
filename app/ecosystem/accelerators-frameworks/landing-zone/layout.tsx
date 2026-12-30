import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo-utils";

export const metadata: Metadata = generatePageMetadata({
  title: "Cloud Landing Zones | Terraform and Bicep",
  description: "Production-grade cloud landing zone blueprints built with Terraform and Bicep, with zero-trust security and separate accounts for production and dev.",
  path: "/ecosystem/accelerators-frameworks/landing-zone",
});

export default function LandingZoneLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
