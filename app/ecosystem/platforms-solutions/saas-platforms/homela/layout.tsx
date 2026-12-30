import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo-utils";

export const metadata: Metadata = generatePageMetadata({
  title: "Homela | Find Homes Across the UK",
  description: "Homela helps people find flats, apartments and houses across the UK with property search, personal recommendations and location insights.",
  path: "/ecosystem/platforms-solutions/saas-platforms/homela",
});

export default function HomelaLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
