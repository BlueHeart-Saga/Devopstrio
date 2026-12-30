import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo-utils";

export const metadata: Metadata = generatePageMetadata({
  title: "DevOps Accelerator | CI/CD and GitOps",
  description: "The Devopstrio DevOps Accelerator: reusable GitHub Actions and Azure DevOps pipelines, plus GitOps cluster delivery with ArgoCD and Flux.",
  path: "/ecosystem/accelerators-frameworks/devops-accelerator",
});

export default function DevopsAcceleratorLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
