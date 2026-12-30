import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo-utils";

export const metadata: Metadata = generatePageMetadata({
  title: "Follow-the-Sun Support | 24/7 Coverage",
  description: "Follow-the-Sun support from Devopstrio: engineering teams across regions provide continuous monitoring and faster issue resolution, day and night.",
  path: "/ecosystem/global-delivery/follow-the-sun-support",
});

export default function FollowTheSunSupportLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
