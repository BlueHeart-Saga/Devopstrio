import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo-utils";

export const metadata: Metadata = generatePageMetadata({
  title: "Campix | School and College Management",
  description: "Campix brings academics, administration, communication, student management and analytics together in one platform for educational institutions.",
  path: "/ecosystem/platforms-solutions/saas-platforms/campix",
});

export default function CampixLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
