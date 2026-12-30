import type { Metadata } from "next";
import { ProductPreload } from "@/components/ProductPreload";
import { generatePageMetadata } from "@/lib/seo-utils";

export const metadata: Metadata = generatePageMetadata({
  title: "Justivon | Find a Verified Solicitor",
  description: "Justivon connects you with verified solicitors for immigration, family, criminal, property, corporate and employment matters, and books appointments.",
  path: "/ecosystem/platforms-solutions/saas-platforms/justivon",
});

export default function JustivonLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ProductPreload url="https://justivon.devopstrio.co.uk/" />
      {children}
    </>
  );
}
