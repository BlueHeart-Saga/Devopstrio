import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo-utils";

export const metadata: Metadata = generatePageMetadata({
  title: "Cloud Management Platform | Multi-Cloud",
  description: "The Devopstrio Cloud Management Platform gives you complete visibility across clouds, live resource tracking and hybrid infrastructure control.",
  path: "/ecosystem/platforms-solutions/cloud-management-platform",
});

export default function CloudManagementPlatformLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
