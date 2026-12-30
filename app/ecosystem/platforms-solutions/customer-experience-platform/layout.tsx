import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo-utils";

export const metadata: Metadata = generatePageMetadata({
  title: "Customer Experience Platform | Omnichannel",
  description: "The Devopstrio Customer Experience Platform delivers consistent service across web, mobile, email, chat, voice and social, with AI chatbots.",
  path: "/ecosystem/platforms-solutions/customer-experience-platform",
});

export default function CustomerExperiencePlatformLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
