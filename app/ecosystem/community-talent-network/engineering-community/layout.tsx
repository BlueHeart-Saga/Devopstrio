import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo-utils";

export const metadata: Metadata = generatePageMetadata({
  title: "Engineering Community | Learn and Build",
  description: "Join the Devopstrio engineering community to learn and build across software, cloud, networking, Python, TypeScript and system architecture.",
  path: "/ecosystem/community-talent-network/engineering-community",
});

export default function EngineeringCommunityLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
