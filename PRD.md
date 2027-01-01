# Portfolio website: product requirements

This file is the source of truth for the site. If the site and this file disagree, one of them has to change.

## 1. Overview

A public website that presents Mohamed Sajath's software projects to people who hire interns and junior developers.
It has one home page and one case study page for each project.

## 2. Problem

The work is spread over several GitHub repositories. Most of the strongest ones are private, and their READMEs explain
how to run the code, not why it matters. A recruiter who opens the GitHub profile sees a small part of the work and has
no quick way to judge it.

## 3. Objectives

1. A recruiter understands within 30 seconds who this is, which kind of role fits, and how to make contact.
2. An engineer can read one case study in about three minutes and come away with something specific to ask about.
3. Every number on the site can be traced to a test report in the project it describes.

## 4. Who it is for

| Reader | Wants to know | Gives the site |
| --- | --- | --- |
| Recruiter | Role, skills, contact, resume | 30 seconds, often on a phone |
| Engineering lead | Can this person reason about a system and its limits? | 3 to 5 minutes on a laptop |
| Lecturer or fellow student | What was built, and by whom | A few minutes |

## 5. Requirements

### Must have

- F1. Home page with an introduction, the projects, skills, a short text about ways of working, and contact links.
- F2. One case study page for each project, with the same structure: problem, what was built, decisions, results, where it
  breaks, what it taught, tools.
- F3. Team projects name the size of the team and say which part was Mohamed Sajath's.
- F4. Private projects are described without a link to the code.
- F5. Contact links for GitHub, LinkedIn, email and a resume in PDF. A link that has no value yet is not shown.
- F6. Works from 320 px wide phones to large screens, with a keyboard, with a screen reader and without JavaScript.

### Should have

- F7. A preview image when a link is shared in a chat or on LinkedIn.
- F8. Education and learning section, shown as soon as its content exists.
- F9. Sitemap, page titles and descriptions for search engines.

### Nice to have

- F10. Articles, a custom domain, visitor statistics that respect privacy.

### Left out on purpose

- Login, database, backend, admin page and mobile app. The content changes a few times a year and lives in one folder.
  Each of these would add cost and attack surface without helping a reader.
- Contact form. An email link does the same job without spam handling or storing personal data.

## 6. Quality requirements

| Topic | Target |
| --- | --- |
| Speed | Pages are built ahead of time. Fonts are served by the site itself. No third-party requests |
| Accessibility | WCAG 2.2 AA. Automated checks find no violations. Colour is never the only signal |
| Privacy | No tracking and no cookies |
| Security | Strict response headers. No secrets in the repository, which is public |
| Upkeep | Text and links are changed in `src/content` without touching components |

## 7. Content rules

1. A number needs a source in the project's own reports. No estimates and no rounding up.
2. Every case study says where the project breaks.
3. Work by teammates is credited to teammates, without naming them.
4. Work done with an AI coding assistant says so.
5. Personal details appear only when their owner has supplied them for this site.

## 8. Design

**Style:** clean and editorial, on a white page.

**One rule for colour.** It comes from the EV battery project, where every chart follows it: *healthy is always blue and
failure is always orange.* On this site blue means working and orange means failing, and orange is used for nothing else.

| Name | Value | Use |
| --- | --- | --- |
| Paper | `#FFFFFF` | Page |
| Ink | `#0B1F4B` | Text |
| Slate | `#4A5A80` | Secondary text |
| Working | `#1D53C6` | Working state, links |
| Failing | `#FF8B1A` | Failing state, limits |
| Haze | `#E6EDFA` | Quiet surfaces, empty marks |

**Type:** Schibsted Grotesk for headings and labels, Literata for reading. Both are open fonts and are served from this
repository.

**The element to remember:** six wide bands on the home page. Each one is a real failure in a test cluster, drawn to scale.
Blue turns orange when the incident opens and blue again when the service has recovered.

**Layout:** left aligned, no cards, few lines. Figures carry the page, and text explains them.

## 9. Technology

| Choice | Why | Trade-off |
| --- | --- | --- |
| Next.js with TypeScript | Builds every page ahead of time, makes preview images, and is already used in Construction SCM | More than a site this small strictly needs |
| Tailwind CSS | Already used in four of the projects | Long class names in components |
| Content in typed files | The compiler refuses a private project with a code link | Editing text means editing a `.ts` file |
| Playwright with axe | Tests the real pages in a real browser and checks accessibility | Slower than unit tests |
| Vercel | Free for a personal site, and already hosts MedNexus | Ties preview images to Next.js features |

## 10. Acceptance criteria

- A1. All pages build, and lint, type check and browser tests pass.
- A2. No horizontal scrolling at 320 px.
- A3. No accessibility violations found by axe on any page.
- A4. No page links to the code of a private project.
- A5. Every link inside the site leads to an existing page.
- A6. With reduced motion switched on, nothing moves.
- A7. The home page makes sense with JavaScript switched off.

## 11. Roadmap

1. **Foundation.** Requirements, design, content model, home page and case studies.
2. **Personal details.** LinkedIn, email and education are in. The resume follows at launch, because it describes the
   projects too.
3. **Launch.** Waits for the owner's word, because the projects are still getting features and fixes. First compare every
   case study and the resume with the current state of its project, and correct the numbers and the limits. Then add the
   resume, connect to Vercel, check the preview and publish. Test the contact links from a phone.
4. **Upkeep.** Add a project when it has results to show. Review the limits in each case study when a project changes.
