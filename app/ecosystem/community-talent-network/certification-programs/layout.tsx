import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo-utils";

export const metadata: Metadata = generatePageMetadata({
  title: "Certification Programs | Azure, AWS, CNCF",
  description: "Prepare for Microsoft, AWS, Linux Foundation and CNCF exams with Devopstrio's certification programmes and hands-on cloud lab environments.",
  path: "/ecosystem/community-talent-network/certification-programs",
});

export default function CertificationProgramsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
