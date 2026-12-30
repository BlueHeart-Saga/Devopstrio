import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo-utils";

export const metadata: Metadata = generatePageMetadata({
  title: "Cybersecurity Innovation Lab | Zero-Trust",
  description: "Inside the Devopstrio Cybersecurity Innovation Lab: zero-trust architecture, supply chain security, policy-as-code and runtime defence.",
  path: "/ecosystem/innovation-labs/cybersecurity-lab",
});

export default function CybersecurityLabLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
