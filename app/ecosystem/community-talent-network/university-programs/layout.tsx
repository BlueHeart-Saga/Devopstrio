import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo-utils";

export const metadata: Metadata = generatePageMetadata({
  title: "University Programs | Cloud and AI Skills",
  description: "Devopstrio works with universities on course modules for Azure, AWS and generative AI, with cloud credits for students to build real projects.",
  path: "/ecosystem/community-talent-network/university-programs",
});

export default function UniversityProgramsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
