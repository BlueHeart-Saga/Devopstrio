import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo-utils";

export const metadata: Metadata = generatePageMetadata({
  title: "CareSuite | Hospital Management Platform",
  description: "CareSuite connects patients, doctors, appointments, medical records, pharmacy, laboratory and hospital operations in one secure platform.",
  path: "/ecosystem/platforms-solutions/saas-platforms/caresuite",
});

export default function CaresuiteLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
