import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo-utils";

export const metadata: Metadata = generatePageMetadata({
  title: "DevOps Innovation Lab | CI/CD and GitOps",
  description: "Inside the Devopstrio DevOps Innovation Lab: GitOps delivery, CI/CD pipelines, developer platforms, Kubernetes and observability.",
  path: "/ecosystem/innovation-labs/devops-lab",
});

export default function DevOpsLabLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
