import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo-utils";

export const metadata: Metadata = generatePageMetadata({
  title: "DevOps Platform | Service Catalog",
  description: "The Devopstrio Enterprise DevOps Platform: a service catalogue with clear ownership, plus self-service templates for compliant repositories.",
  path: "/ecosystem/platforms-solutions/devops-platform",
});

export default function DevopsPlatformLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
