"use client";

import React from "react";

const certLogos = [
  // Compliance
  { name: "GDPR", alt: "GDPR compliance badge", src: "/webp/assets/About-page/complience-Logos/GDPR.webp" },
  { name: "ISO", alt: "ISO/IEC 27001 information security management badge", src: "/webp/assets/About-page/complience-Logos/ISO.webp" },
  { name: "HIPAA", alt: "HIPAA compliance badge", src: "/webp/assets/About-page/complience-Logos/HIPAA.webp" },
  { name: "NIST", alt: "NIST (National Institute of Standards and Technology) logo", src: "/webp/assets/About-page/complience-Logos/NIST.webp" },
  { name: "FDA", alt: "U.S. Food and Drug Administration (FDA) logo", src: "/webp/assets/About-page/complience-Logos/FDA.webp" },
  // Certifications
  { name: "AWS", alt: "Amazon Web Services (AWS) logo", src: "/assets/About-page/Certification/Aws_1.svg" },
  { name: "Azure", alt: "Microsoft Azure logo", src: "/assets/About-page/Certification/AZURE-icon.svg" },
  { name: "CISSP", alt: "CISSP certification logo", src: "/assets/About-page/Certification/cissp.svg" },
  { name: "OSCP", alt: "OSCP certification logo", src: "/assets/About-page/Certification/oscp.svg" },
  { name: "CREST", alt: "CREST accreditation logo", src: "/assets/About-page/Certification/CREST.svg" },
  { name: "CEH", alt: "Certified Ethical Hacker (CEH) logo", src: "/assets/About-page/Certification/CEH.svg" },
  // Our Certifications
  { name: "Group 1", alt: "FOSDEM logo", src: "/webp/assets/About-page/our-Certification/Group_1.webp" },
  { name: "Group 2", alt: "GitLab logo", src: "/webp/assets/About-page/our-Certification/Group_2.webp" },
  { name: "Group 3", alt: "GDPR badge with padlock and EU stars", src: "/webp/assets/About-page/our-Certification/Group_3.webp" },
  { name: "Group 4", alt: "California Consumer Privacy Act (CCPA) badge", src: "/webp/assets/About-page/our-Certification/Group_4.webp" },
  { name: "Group 5", alt: "AWS logo", src: "/webp/assets/About-page/our-Certification/Group_5.webp" },
  { name: "Group 6", alt: "HIPAA Compliant Business Associate badge, marked Aligned", src: "/webp/assets/About-page/our-Certification/Group_6.webp" },
  { name: "Group 7", alt: "ISO 27001:2022 badge, marked Aligned", src: "/webp/assets/About-page/our-Certification/Group_7.webp" },
  { name: "Group 8", alt: "ISO 9001:2015 badge, marked Aligned", src: "/webp/assets/About-page/our-Certification/Group_8.webp" },
  { name: "Group 9", alt: "ISO 42001:2023 badge, marked Aligned", src: "/webp/assets/About-page/our-Certification/Group_9.webp" },
  { name: "Group 10", alt: "Cyber Essentials logo", src: "/webp/assets/About-page/our-Certification/Group_10.webp" }
];

export function TrustSignal() {
  return (
    <section className="w-full py-8 bg-black border-y border-zinc-900/50 overflow-hidden" aria-label="Certifications and Compliance">
      <div className="flex whitespace-nowrap overflow-x-hidden relative w-full">
        <div className="flex gap-16 items-center animate-marquee">
          {/* The list is rendered twice for a seamless loop; the second copy is hidden from assistive tech. */}
          {[...certLogos, ...certLogos].map((item, index) => {
            const isLoopCopy = index >= certLogos.length;
            return (
            <div key={`${item.name}-${index}`} className="flex-shrink-0 flex items-center justify-center" aria-hidden={isLoopCopy || undefined}>
              <img src={item.src}
                alt={isLoopCopy ? "" : item.alt}
                className="h-8 md:h-11 w-auto object-contain pointer-events-none select-none"
              loading="lazy" />
            </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default TrustSignal;
