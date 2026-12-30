import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo-utils";

export const metadata: Metadata = generatePageMetadata({
  title: "Cloud Innovation Lab | Multi-Cloud R&D",
  description: "Inside the Devopstrio Cloud Innovation Lab: testing landing zones, multi-cloud architecture, migration cutovers and resilient platforms.",
  path: "/ecosystem/innovation-labs/cloud-lab",
});

export default function CloudLabLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
