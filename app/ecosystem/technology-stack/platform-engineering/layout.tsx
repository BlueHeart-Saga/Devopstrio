import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo-utils";

export const metadata: Metadata = generatePageMetadata({
  title: "Platform Engineering Technology Stack",
  description: "Devopstrio's platform engineering stack: Backstage developer portals, automated repository templates, CI/CD pipelines and secure IAM boundaries.",
  path: "/ecosystem/technology-stack/platform-engineering",
});

export default function PlatformEngineeringLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
