import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo-utils";

export const metadata: Metadata = generatePageMetadata({
  title: "Open Source | Terraform, GitOps and Helm",
  description: "Explore Devopstrio's open source work: infrastructure-as-code for Azure and AWS, GitOps blueprints, Helm charts and Kubernetes security.",
  path: "/ecosystem/community-talent-network/open-source-contributions",
});

export default function OpenSourceContributionsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
