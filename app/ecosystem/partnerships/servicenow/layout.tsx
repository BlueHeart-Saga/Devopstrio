import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo-utils";

export const metadata: Metadata = generatePageMetadata({
  title: "ServiceNow Partnership | ITSM and ITOM",
  description: "Devopstrio and ServiceNow: ITSM and ITOM modernisation, Now Assist AI workflows and automated discovery across cloud and on-premises systems.",
  path: "/ecosystem/partnerships/servicenow",
});

export default function ServicenowLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
