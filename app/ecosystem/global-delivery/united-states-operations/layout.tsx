import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo-utils";

export const metadata: Metadata = generatePageMetadata({
  title: "United States Operations | Cloud and AI",
  description: "Devopstrio works with organisations across the United States to modernise technology, speed up cloud adoption and build intelligent platforms.",
  path: "/ecosystem/global-delivery/united-states-operations",
});

export default function UnitedStatesOperationsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
