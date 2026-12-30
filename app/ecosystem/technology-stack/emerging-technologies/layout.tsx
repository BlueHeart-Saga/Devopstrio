import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo-utils";

export const metadata: Metadata = generatePageMetadata({
  title: "Emerging Technologies | Post-Quantum",
  description: "Emerging technologies at Devopstrio: post-quantum cryptography with ML-KEM and ML-DSA, and confidential computing on AMD and Intel hardware.",
  path: "/ecosystem/technology-stack/emerging-technologies",
});

export default function EmergingTechnologiesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
