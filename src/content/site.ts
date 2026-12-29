/**
 * Personal details and links. This is the file to edit first.
 *
 * Anything set to null is left out of the site until it has a value.
 */

type Education = {
  /** For example "BSc in Computer Science" */
  title: string;
  /** For example "University of ..." */
  place: string;
  /** For example "2023 to 2027" */
  period: string;
  note?: string;
};

type Links = {
  github: string;
  /** For example "https://www.linkedin.com/in/your-name" */
  linkedin: string | null;
  /** The address is visible to everyone, so choose one that may receive spam. */
  email: string | null;
  /** Put the file in a folder named "public" next to "src". "public/resume.pdf" is "/resume.pdf" here. */
  resume: string | null;
};

const vercelDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const site = {
  name: "Mohamed Sajath",
  headline: ["I build software,", "then break it on purpose"],
  intro:
    "I’m a full-stack and AI developer looking for an internship or first job. These are six failures I caused in a test cluster, and how long each one took to recover.",
  description:
    "Mohamed Sajath is a full-stack and AI developer looking for an internship or first job. Every project here says what was measured and where it breaks.",

  /** Used for search engines and link previews. Vercel fills it in. A custom domain goes in NEXT_PUBLIC_SITE_URL. */
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (vercelDomain ? `https://${vercelDomain}` : "http://localhost:3000"),

  links: {
    github: "https://github.com/msajath",
    linkedin: null,
    email: null,
    resume: null,
  } as Links,

  /** Newest first. The section appears as soon as there is one entry. */
  education: [] as Education[],
};
