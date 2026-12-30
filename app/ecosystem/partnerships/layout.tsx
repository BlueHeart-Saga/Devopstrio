import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo-utils";

export const metadata: Metadata = generatePageMetadata({
  title: "Technology Partnerships | Cloud Leaders",
  description: "Devopstrio's technology partnerships with Microsoft, AWS, Google Cloud and more, delivering secure, scalable and future-ready solutions.",
  path: "/ecosystem/partnerships",
});

export default function PartnershipsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
