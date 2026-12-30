import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo-utils";

export const metadata: Metadata = generatePageMetadata({
  title: "Quality Engineering Technology Stack",
  description: "Devopstrio's quality engineering stack: automated cross-browser testing, SonarQube quality gates and dependency checks built into CI/CD.",
  path: "/ecosystem/technology-stack/quality-engineering",
});

export default function QualityEngineeringLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
