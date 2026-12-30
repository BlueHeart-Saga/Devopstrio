import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo-utils";

export const metadata: Metadata = generatePageMetadata({
  title: "Cloud Accelerator | Terraform and Bicep",
  description: "The Devopstrio Cloud Accelerator: standard Terraform and Bicep modules with tested GitHub Actions and Azure DevOps pipelines for faster cloud builds.",
  path: "/ecosystem/accelerators-frameworks/cloud-accelerator",
});

export default function CloudAcceleratorLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
