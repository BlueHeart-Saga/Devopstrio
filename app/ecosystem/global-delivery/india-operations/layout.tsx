import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo-utils";

export const metadata: Metadata = generatePageMetadata({
  title: "India Engineering Center | Delivery Hub",
  description: "Devopstrio's India Engineering Center: enterprise software, AI, cloud engineering, DevOps automation and managed services for clients worldwide.",
  path: "/ecosystem/global-delivery/india-operations",
});

export default function IndiaOperationsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
