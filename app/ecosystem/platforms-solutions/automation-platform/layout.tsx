import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo-utils";

export const metadata: Metadata = generatePageMetadata({
  title: "Automation Platform | Workflows and CI/CD",
  description: "The Devopstrio Enterprise Automation Platform automates approvals, requests, onboarding, testing, CI/CD pipelines and software releases.",
  path: "/ecosystem/platforms-solutions/automation-platform",
});

export default function AutomationPlatformLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
