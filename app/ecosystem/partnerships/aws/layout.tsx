import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo-utils";

export const metadata: Metadata = generatePageMetadata({
  title: "AWS Partnership | EKS and Cloud Architecture",
  description: "Devopstrio and Amazon Web Services: Well-Architected reviews, EKS modernisation and scalable AI infrastructure for enterprise workloads.",
  path: "/ecosystem/partnerships/aws",
});

export default function AwsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
