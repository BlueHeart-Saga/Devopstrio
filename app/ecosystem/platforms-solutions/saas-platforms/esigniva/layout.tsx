import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo-utils";

export const metadata: Metadata = generatePageMetadata({
  title: "eSigniva | Electronic Signature Platform",
  description: "eSigniva brings e-signatures and document workflows together. Send documents, collect signatures and keep every agreement moving online.",
  path: "/ecosystem/platforms-solutions/saas-platforms/esigniva",
});

export default function EsignivaLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
