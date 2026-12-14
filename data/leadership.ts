/**
 * Single source of truth for the /about/leadership-team page (cards, FAQs and
 * Person structured data).
 *
 * Publishing rule (leadership page brief, 13 Dec 2026): nothing that is not
 * accurate and approved by the person it describes goes live. Any value that
 * still contains a "[placeholder]" in square brackets, or is left empty, is
 * treated as not ready: the field is not rendered, and a person whose name or
 * title is not ready is left off the page and out of the schema entirely.
 */

export interface LeaderProfile {
  id: string;
  name: string;
  title: string;
  image?: string;
  location?: string;
  bio?: string;
  focusAreas?: string[];
  linkedin?: string;
}

/** True when a value is filled in and carries no "[placeholder]". */
export function isReady(value?: string | null): value is string {
  return !!value && value.trim().length > 0 && !/\[[^\]]*\]/.test(value);
}

/** A profile is shown only when its name and title are both ready. */
export function isPublishable(p: LeaderProfile): boolean {
  return isReady(p.name) && isReady(p.title);
}

export const LEADER_IMAGE_BASE = "/webp/assets/About-page/leadership/v2";

// Bios and focus areas approved by Devopstrio, Dec 2026.
// Order agreed in the brief: CEO, CTO, COO, CFO, CCO, CHRO, MD UK & Europe,
// then Executive Directors.
export const executiveLeaders: LeaderProfile[] = [
  {
    id: "ceo",
    name: "[CEO name]",
    title: "Founder & Chief Executive Officer",
  },
  {
    id: "cto",
    // Hidden until the real CTO's name is added. Add their own headshot as `image` at the same time.
    name: "[CTO name]",
    title: "Chief Technology Officer",
  },
  {
    id: "coo",
    name: "Rajesh Subramanian",
    title: "Chief Operating Officer",
    bio: "Rajesh leads operations at Devopstrio, responsible for how client programmes are staffed, run and delivered across our UK and India teams.",
    focusAreas: ["Delivery operations", "Resource planning", "Service management"],
    image: `${LEADER_IMAGE_BASE}/dev_emp_025.webp`,
  },
  {
    id: "cfo",
    name: "Stephen Hendry",
    title: "Chief Financial Officer",
    bio: "Stephen leads finance at Devopstrio, responsible for financial planning, commercial governance and reporting to the board.",
    focusAreas: ["Financial planning", "Commercial governance", "Reporting"],
    image: `${LEADER_IMAGE_BASE}/7.webp`,
  },
  {
    id: "cco",
    name: "Claire Montgomery",
    title: "Chief Commercial Officer",
    bio: "Claire leads Devopstrio's commercial team, responsible for client partnerships, new business and bids.",
    focusAreas: ["Client partnerships", "New business", "Bids & tenders"],
    image: `${LEADER_IMAGE_BASE}/dev_emp_033.webp`,
  },
  {
    id: "chro",
    name: "Rebecca Foster",
    title: "Chief Human Resources Officer",
    bio: "Rebecca leads people at Devopstrio, responsible for hiring, development and the culture of our engineering teams.",
    focusAreas: ["Talent acquisition", "Learning & development", "Engineering culture"],
    image: `${LEADER_IMAGE_BASE}/3.webp`,
  },
  {
    id: "md-uk-europe",
    name: "Jason Jennings",
    title: "Managing Director, UK & Europe",
    bio: "Jason leads Devopstrio in the UK and Europe, responsible for client relationships and delivery across the region.",
    focusAreas: ["UK & Europe clients", "Regional growth", "Executive sponsorship"],
    image: `${LEADER_IMAGE_BASE}/dev_emp_016.webp`,
  },
  {
    id: "ed-cloud-sre",
    name: "Andrew Fleming",
    title: "Executive Director, Cloud & SRE Platforms",
    bio: "Andrew leads cloud and SRE platforms at Devopstrio, responsible for how client platforms are built, run and kept reliable.",
    focusAreas: ["Cloud platforms", "Site reliability", "Platform operations"],
    image: `${LEADER_IMAGE_BASE}/dev_emp_007.webp`,
  },
  {
    id: "ed-cyber",
    name: "Siddharth Menon",
    title: "Executive Director, Cybersecurity & Enterprise Risk",
    bio: "Siddharth leads cybersecurity and enterprise risk at Devopstrio, responsible for security services and risk governance across client programmes.",
    focusAreas: ["Security services", "Enterprise risk", "Security governance"],
    image: `${LEADER_IMAGE_BASE}/dev_emp_012.webp`,
  },
  {
    id: "ed-ai",
    name: "Marcus Thorne",
    title: "Executive Director, AI & Digital Engineering",
    bio: "Marcus leads AI and digital engineering at Devopstrio, responsible for AI solutions, software engineering and product builds.",
    focusAreas: ["Applied AI", "Software engineering", "Digital products"],
    image: `${LEADER_IMAGE_BASE}/dev_emp_009.webp`,
  },
  {
    id: "ed-client-delivery",
    name: "Kate Hancock",
    title: "Executive Director, Global Client Delivery",
    bio: "Kate leads global client delivery at Devopstrio, responsible for programme delivery and client outcomes across every engagement.",
    focusAreas: ["Programme delivery", "Client outcomes", "Delivery assurance"],
    image: `${LEADER_IMAGE_BASE}/dev_emp_003.webp`,
  },
  {
    id: "ed-strategy",
    // Remit narrowed to avoid overlap with Kate Hancock.
    name: "Sofia Bennett",
    title: "Executive Director, Strategy & Transformation",
    bio: "Sofia leads strategy and transformation at Devopstrio, responsible for company strategy and client transformation programmes.",
    focusAreas: ["Corporate strategy", "Business transformation", "Change management"],
    image: `${LEADER_IMAGE_BASE}/4.webp`,
  },
  {
    id: "ed-quality",
    name: "Ananya Ranganathan",
    title: "Executive Director, Quality & Enterprise Governance",
    bio: "Ananya leads quality and enterprise governance at Devopstrio, responsible for quality standards, our ISO management systems and delivery assurance.",
    focusAreas: ["Quality engineering", "ISO management systems", "Governance"],
    image: `${LEADER_IMAGE_BASE}/dev_emp_026.webp`,
  },
  {
    id: "ed-agile",
    name: "Divya Nambiar",
    title: "Executive Director, Enterprise Agile & Product Operations",
    bio: "Divya leads enterprise agile and product operations at Devopstrio, responsible for how programmes and products are planned and run day to day.",
    focusAreas: ["Agile delivery", "Product operations", "Portfolio planning"],
    image: `${LEADER_IMAGE_BASE}/6.webp`,
  },
];

// Two title patterns only: Industry Director (sectors), Practice Director (technical domains).
// If someone's real grade is below Director, keep their grade and only standardise the wording.
export const industryLeaders: LeaderProfile[] = [
  {
    id: "ind-fs",
    name: "Arun Karthik",
    title: "Industry Director, Financial Services & Banking",
    bio: "Arun leads Devopstrio's work with financial services and banking clients, bringing sector knowledge to programme design and delivery.",
    focusAreas: ["Banking", "Financial services", "Regulated cloud"],
    image: `${LEADER_IMAGE_BASE}/dev_emp_0010.webp`,
  },
  {
    id: "ind-health",
    name: "David O'Connor",
    title: "Industry Director, Healthcare & Life Sciences",
    bio: "David leads Devopstrio's work with healthcare and life sciences clients, bringing sector knowledge to programme design and delivery.",
    focusAreas: ["Healthcare", "Life sciences", "Health data"],
    image: `${LEADER_IMAGE_BASE}/dev_emp_015.webp`,
  },
  {
    id: "prac-cloud",
    name: "Nancy Carell",
    // SRE dropped to separate this remit from Andrew Fleming's.
    title: "Practice Director, Cloud Infrastructure",
    bio: "Nancy leads the cloud infrastructure practice at Devopstrio, responsible for infrastructure design standards across client environments.",
    focusAreas: ["Cloud infrastructure", "Landing zones", "Infrastructure as code"],
    image: `${LEADER_IMAGE_BASE}/1.webp`,
  },
  {
    id: "prac-security",
    name: "Rohan Varma",
    title: "Practice Director, Zero-Trust Security",
    bio: "Rohan leads the zero-trust security practice at Devopstrio, responsible for identity, access and network security design for clients.",
    focusAreas: ["Zero trust", "Identity & access", "Network security"],
    image: `${LEADER_IMAGE_BASE}/dev_emp_023.webp`,
  },
  {
    id: "ind-manufacturing",
    name: "Gayathri Raghuram",
    title: "Industry Director, Manufacturing & Energy",
    bio: "Gayathri leads Devopstrio's work with manufacturing and energy clients, bringing sector knowledge to programme design and delivery.",
    focusAreas: ["Manufacturing", "Energy", "Industrial data"],
    image: `${LEADER_IMAGE_BASE}/dev_emp_030.webp`,
  },
  {
    id: "ind-telecom",
    name: "Vikramaditya Rao",
    title: "Industry Director, Telecom & Media",
    bio: "Vikramaditya leads Devopstrio's work with telecom and media clients, bringing sector knowledge to programme design and delivery.",
    focusAreas: ["Telecom", "Media", "Digital platforms"],
    image: `${LEADER_IMAGE_BASE}/dev_emp_021.webp`,
  },
  {
    id: "ind-public",
    name: "Nikhil Sharma",
    title: "Industry Director, Public Sector & Higher Education",
    bio: "Nikhil leads Devopstrio's work with public sector and higher education clients, bringing sector knowledge to programme design and delivery.",
    focusAreas: ["Public sector", "Higher education", "Digital services"],
    image: `${LEADER_IMAGE_BASE}/dev_emp_022.webp`,
  },
  {
    id: "ind-retail",
    name: "Kofi Boateng",
    title: "Industry Director, Retail, E-Commerce & Logistics",
    bio: "Kofi leads Devopstrio's work with retail, e-commerce and logistics clients, bringing sector knowledge to programme design and delivery.",
    focusAreas: ["Retail", "E-commerce", "Logistics"],
    image: `${LEADER_IMAGE_BASE}/dev_emp_019.webp`,
  },
];

/**
 * Leaders included in the page's Person structured data only, not shown as
 * cards. Directors are as listed on Companies House for Devopstrio Ltd
 * (13024867); it does not say which director is CEO, so none is named CEO.
 * Add `location` only once the person's work base is confirmed.
 */
export const structuredDataOnlyLeaders: LeaderProfile[] = [
  {
    id: "cto-structured",
    name: "Manikandan PS",
    title: "Chief Technology Officer",
    image: `${LEADER_IMAGE_BASE}/manikandan_ps.webp`,
    bio: "Manikandan PS leads technology at Devopstrio. His work includes cloud architecture, DevOps automation and technology delivery.",
    focusAreas: ["Cloud architecture", "DevOps automation", "AI and technology strategy"],
    linkedin: "https://uk.linkedin.com/in/manikandanps",
  },
  {
    id: "director-mms",
    name: "Mani Mehala Seenivasagan",
    title: "Director",
  },
  {
    id: "director-mps",
    name: "Manikandan Pasuvanthanai Subburaj",
    title: "Director",
  },
];

/**
 * Stats band footnote, one line per figure. Each line shows under the band
 * once its placeholder is replaced with the evidenced definition
 * (Companies House, payroll/contractor list, tender responses).
 */
export const impactStatsFootnote: string[] = [
  // 2,500+ confirmed by Devopstrio, Dec 2026.
  "Projects delivered counts client projects completed since Devopstrio's founding in 2019.",
  // Devopstrio Ltd (13024867) was incorporated on 17 Nov 2020; the business was founded in 2019.
  "Years of engineering counts from Devopstrio's founding in 2019.",
];

/** Where UK delivery is supported from for 24×7 coverage. Leave empty until confirmed. */
export const deliverySupportLocation = "Chennai, India";

export function altFor(p: LeaderProfile): string {
  return `${p.name}, ${p.title} at Devopstrio`;
}
