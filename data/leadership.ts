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
    image: `${LEADER_IMAGE_BASE}/dev_emp_025.webp`,
  },
  {
    id: "cfo",
    name: "Stephen Hendry",
    title: "Chief Financial Officer",
    image: `${LEADER_IMAGE_BASE}/7.webp`,
  },
  {
    id: "cco",
    name: "Claire Montgomery",
    title: "Chief Commercial Officer",
    image: `${LEADER_IMAGE_BASE}/dev_emp_033.webp`,
  },
  {
    id: "chro",
    name: "Rebecca Foster",
    title: "Chief Human Resources Officer",
    image: `${LEADER_IMAGE_BASE}/3.webp`,
  },
  {
    id: "md-uk-europe",
    name: "Jason Jennings",
    title: "Managing Director, UK & Europe",
    image: `${LEADER_IMAGE_BASE}/dev_emp_016.webp`,
  },
  {
    id: "ed-cloud-sre",
    name: "Andrew Fleming",
    title: "Executive Director, Cloud & SRE Platforms",
    image: `${LEADER_IMAGE_BASE}/dev_emp_007.webp`,
  },
  {
    id: "ed-cyber",
    name: "Siddharth Menon",
    title: "Executive Director, Cybersecurity & Enterprise Risk",
    image: `${LEADER_IMAGE_BASE}/dev_emp_012.webp`,
  },
  {
    id: "ed-ai",
    name: "Marcus Thorne",
    title: "Executive Director, AI & Digital Engineering",
    image: `${LEADER_IMAGE_BASE}/dev_emp_009.webp`,
  },
  {
    id: "ed-client-delivery",
    name: "Kate Hancock",
    title: "Executive Director, Global Client Delivery",
    image: `${LEADER_IMAGE_BASE}/dev_emp_003.webp`,
  },
  {
    id: "ed-strategy",
    // Remit narrowed to avoid overlap with Kate Hancock.
    name: "Sofia Bennett",
    title: "Executive Director, Strategy & Transformation",
    image: `${LEADER_IMAGE_BASE}/4.webp`,
  },
  {
    id: "ed-quality",
    name: "Ananya Ranganathan",
    title: "Executive Director, Quality & Enterprise Governance",
    image: `${LEADER_IMAGE_BASE}/dev_emp_026.webp`,
  },
  {
    id: "ed-agile",
    name: "Divya Nambiar",
    title: "Executive Director, Enterprise Agile & Product Operations",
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
    image: `${LEADER_IMAGE_BASE}/dev_emp_0010.webp`,
  },
  {
    id: "ind-health",
    name: "David O'Connor",
    title: "Industry Director, Healthcare & Life Sciences",
    image: `${LEADER_IMAGE_BASE}/dev_emp_015.webp`,
  },
  {
    id: "prac-cloud",
    name: "Nancy Carell",
    // SRE dropped to separate this remit from Andrew Fleming's.
    title: "Practice Director, Cloud Infrastructure",
    image: `${LEADER_IMAGE_BASE}/1.webp`,
  },
  {
    id: "prac-security",
    name: "Rohan Varma",
    title: "Practice Director, Zero-Trust Security",
    image: `${LEADER_IMAGE_BASE}/dev_emp_023.webp`,
  },
  {
    id: "ind-manufacturing",
    name: "Gayathri Raghuram",
    title: "Industry Director, Manufacturing & Energy",
    image: `${LEADER_IMAGE_BASE}/dev_emp_030.webp`,
  },
  {
    id: "ind-telecom",
    name: "Vikramaditya Rao",
    title: "Industry Director, Telecom & Media",
    image: `${LEADER_IMAGE_BASE}/dev_emp_021.webp`,
  },
  {
    id: "ind-public",
    name: "Nikhil Sharma",
    title: "Industry Director, Public Sector & Higher Education",
    image: `${LEADER_IMAGE_BASE}/dev_emp_022.webp`,
  },
  {
    id: "ind-retail",
    name: "Kofi Boateng",
    title: "Industry Director, Retail, E-Commerce & Logistics",
    image: `${LEADER_IMAGE_BASE}/dev_emp_019.webp`,
  },
];

/**
 * Stats band footnote, one line per figure. Each line shows under the band
 * once its placeholder is replaced with the evidenced definition
 * (Companies House, payroll/contractor list, tender responses).
 */
export const impactStatsFootnote: string[] = [
  "Projects delivered counts [definition, e.g. client engagements and product releases since year].",
  // Devopstrio Ltd (13024867) was incorporated on 17 Nov 2020; the business was founded in 2019.
  "Years of engineering counts from Devopstrio's founding in 2019.",
];

/** Where UK delivery is supported from for 24×7 coverage. Leave empty until confirmed. */
export const deliverySupportLocation = "Chennai, India";

export function altFor(p: LeaderProfile): string {
  return `${p.name}, ${p.title} at Devopstrio`;
}
