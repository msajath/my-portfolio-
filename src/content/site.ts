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
    "I’m a computer engineering student looking for an internship or first job in full-stack or AI development. These are six failures I caused in a test cluster, and how long each one took to recover.",
  description:
    "Mohamed Sajath studies computer engineering at the University of Ruhuna and is looking for an internship or first job in full-stack or AI development. Every project here says what was measured and where it breaks.",

  /** Used for search engines and link previews. Vercel fills it in. A custom domain goes in NEXT_PUBLIC_SITE_URL. */
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (vercelDomain ? `https://${vercelDomain}` : "http://localhost:3000"),

  links: {
    github: "https://github.com/msajath",
    linkedin: "https://www.linkedin.com/in/mohamed-sajath-74ba17263",
    email: "mmsajath10867@gmail.com",
    resume: null,
  } as Links,

  /** Newest first. The section appears as soon as there is one entry. */
  education: [
    {
      title: "BScEng (Hons) in Computer Engineering",
      place: "Faculty of Engineering, University of Ruhuna, Sri Lanka",
      period: "2024 to 2028",
    },
  ] as Education[],
};
