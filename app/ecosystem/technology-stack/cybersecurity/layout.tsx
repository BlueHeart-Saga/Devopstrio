import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo-utils";

export const metadata: Metadata = generatePageMetadata({
  title: "Cybersecurity Technology Stack",
  description: "The technologies behind Devopstrio's cybersecurity work: identity, authentication, privileged access and protection for Azure, AWS and GCP.",
  path: "/ecosystem/technology-stack/cybersecurity",
});

export default function CybersecurityLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
