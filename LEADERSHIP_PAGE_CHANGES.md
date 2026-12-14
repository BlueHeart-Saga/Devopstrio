# Leadership page changes: status update

14 Dec 2026 · @Manikandan

Page: devopstrio.co.uk/about/leadership-team. Live on `main` (commit 65c90d0b). Anything in [square brackets] still needs real details. Fields that still contain a placeholder are hidden on the site automatically. Don't publish any name, title, bio, photo or figure that isn't accurate and approved by the person it describes.

## 1. Summary of changes

| # | Area | Change | Priority | Status |
|---|---|---|---|---|
| 1 | Executive section | Add Founder & CEO [name] and CTO Manikandan PS at the top | High | **Partly done.** CTO is live as the first card. CEO card is ready but hidden until the name is added. |
| 2 | Sofia | Add her surname, or remove her until it's confirmed | High | **Decision changed.** Kept on the page as "Sofia", first name only, until her surname is confirmed. |
| 3 | Executive profiles | Add headshot, two-line bio, location and LinkedIn link | High | **Partly done.** Cards support all four, but no bios, locations or LinkedIn links are added yet. Location removed from the CTO card. |
| 4 | Stats band | Check each figure against evidence and add a footnote | High | **Open.** Figures are unchanged. The footnote is built but hidden until the definitions are added. |
| 5 | Hero quote | Replace with a factual intro | High | **Done** |
| 6 | Executive order | CEO, CTO, COO, CFO, CCO, CHRO, MD UK & Europe, then Executive Directors | Medium | **Done** (the CEO joins the top once named) |
| 7 | Overlapping roles | Make each remit distinct | Medium | **Done.** Sofia's remit is now Strategy & Transformation; Nancy Carell's is Cloud Infrastructure. |
| 8 | Industry titles | Standardise | Medium | **Done.** Each title still needs checking against the person's real grade. |
| 9 | Delivery team | Move to Our Team page or rename section | Medium | **Decision changed.** Kept on the leadership page with the original heading and style. The /about/our-team page was removed. |
| 10 | FAQs | Add the answers | Medium | **3 of 4 live.** The certifications FAQ is held back until certifications are confirmed. |
| 11 | SEO | New title, description and Person schema | Low | **Done** |

## 2. Hero and executives

H1: Leadership & Executive Team. **Live.**

Intro (live): Devopstrio is led by engineers and operators who deliver cloud, AI and security programmes for clients across the UK, Europe and India. Meet the people accountable for how we deliver.

To add the sectors, change it to "…for [public sector, financial services and enterprise] clients…" once confirmed.

Buttons: Meet our leaders · Join our team. **Live.**

CTO bio (draft, hidden): Manikandan leads Devopstrio's technology strategy, architecture standards and product engineering, including Brio and eSigniva. A cloud architect specialising in Azure landing zones, networking and platform engineering, he has led delivery for [UK public sector and enterprise] clients. [Add years of experience and key certifications.]

"Based in London" was removed with the location tag. Manikandan needs to approve the bio before it goes live.

### Executive leadership (live order)

- [CEO name], Founder & Chief Executive Officer. *Hidden until the name is added.*
- Manikandan PS, Chief Technology Officer
- Rajesh Subramanian, Chief Operating Officer
- Stephen Hendry, Chief Financial Officer
- Claire Montgomery, Chief Commercial Officer
- Sarah Jenkins, Chief Human Resources Officer
- Jason Jennings, Managing Director, UK & Europe
- Andrew Fleming, Executive Director, Cloud & SRE Platforms
- Siddharth Menon, Executive Director, Cybersecurity & Enterprise Risk
- Marcus Thorne, Executive Director, AI & Digital Engineering
- Kate Hancock, Executive Director, Global Client Delivery
- Sofia [surname], Executive Director, Strategy & Transformation. *Shown as "Sofia" for now.*
- Ananya Ranganathan, Executive Director, Quality & Enterprise Governance
- Divya Nambiar, Executive Director, Enterprise Agile & Product Operations

### Profile card

Built; each field shows once filled in: headshot, name and title, location, two-line bio, three focus-area tags, LinkedIn icon.

Headshots still use the existing rectangular crop. Switch to square once new matching photos are available.

Bio template: [First name] leads [function] at Devopstrio, responsible for [scope]. Previously [role] at [company], with [x] years in [domain].

## 3. Industry & domain leadership. Live.

| Person | Live title |
|---|---|
| Arun Karthik | Industry Director, Financial Services & Banking |
| David O'Connor | Industry Director, Healthcare & Life Sciences |
| Nancy Carell | Practice Director, Cloud Infrastructure |
| Rohan Varma | Practice Director, Zero-Trust Security |
| Gayathri Raghuram | Industry Director, Manufacturing & Energy |
| Vikramaditya Rao | Industry Director, Telecom & Media |
| Nikhil Sharma | Industry Director, Public Sector & Higher Education |
| Kofi Boateng | Industry Director, Retail, E-Commerce & Logistics |

Still to check: if anyone's actual grade is below Director (e.g. Rohan Varma or Gayathri Raghuram were "Principal"), keep their real grade and only standardise the wording.

## 4. Global delivery team

Decision: keep all 14 people on the leadership page under the original heading "A Global Delivery Model Built on Local Strength", in the original card style, first names only. No separate Our Team page.

Use full names only where each person has agreed in writing.

## 5. Stats band. Open.

Live figures: 2,500+ projects, 525+ experts, 7+ years, 24×7. These are not yet evidenced.

Footnote (built, hidden until filled): Projects delivered counts [definition, e.g. client engagements and product releases since year]. Technology experts includes employees and contracted specialists as at [month year]. Years of engineering counts from [founding year].

Check the figures against Companies House (incorporation date), your payroll and contractor list, and your tender responses.

Note: "525+ engineers" also appears in the careers card of the Enterprise Showcase carousel on this page.

## 6. FAQ answers

- **Who leads Devopstrio's technical and executive organisation?**
  Live: "Devopstrio's executive team, including CTO Manikandan PS, covers technology, operations, finance, commercial, people and delivery."
  Switches automatically to "Devopstrio is led by [CEO name], Founder & CEO, and Manikandan PS, CTO…" once the CEO name is added.
- **What certifications are held by Devopstrio's technical leadership?** *Removed from the page.*
  [List only certifications people actually hold. Company-level certifications such as ISO 27001 or Cyber Essentials only if certified, with the certificate number available on request.]
- **How does Devopstrio's leadership structure support global enterprise clients?**
  Live: "Every client engagement has an executive sponsor from the leadership team, an industry director who knows the sector, and a named delivery lead. UK clients are managed from London."
  Add ", with delivery support from [location] for 24×7 coverage" once confirmed.
- **What engineering philosophy guides Devopstrio's leadership?** Live as written.

## 7. SEO. Done.

- Title tag: Leadership Team | Devopstrio — Cloud, AI & DevOps Engineering
- Meta description: Meet the Devopstrio leadership team: the executives and industry directors behind our cloud, AI, security and DevOps delivery for UK and global clients.
- Structured data: an Organization schema with each listed executive and industry director as a Person (name, jobTitle, image). sameAs is added automatically once LinkedIn URLs are added.
- Image alt text: "[Name], [Title] at Devopstrio" on every headshot, including the delivery team.

## 8. Before publishing

The page is already live, so these are now urgent.

- [ ] Every named person is current staff, has approved their name, title, photo and bio, and gave written consent to appear
- [ ] CEO name added
- [ ] Sofia's surname added
- [x] Overlapping remits resolved
- [ ] Stats checked against evidence and footnote filled in
- [ ] Certifications confirmed before the FAQ is restored
- [ ] Titles match LinkedIn profiles and tender documents
- [ ] Headshots are your own or properly licensed

## Where to fill in details

`data/leadership.ts`. CEO name, surnames, bios, locations, focus-area tags, LinkedIn URLs, the stats footnote and the 24×7 support location all go there. Each appears on the site once its placeholder is replaced.
