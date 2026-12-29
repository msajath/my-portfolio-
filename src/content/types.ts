/** A private project has no place to put a link, so its code can't be linked by mistake. */
export type Code =
  | { access: "public"; url: `https://github.com/${string}` }
  | { access: "private" };

/**
 * Who built it. A solo project says how much an AI coding assistant helped, as its commits show it.
 * A team project says which part was Mohamed's, so teammates get credit for theirs.
 */
export type Team =
  | { kind: "solo"; aiAssistant: "yes" | "a little" | "no" }
  | { kind: "team"; people: number; myPart: string };

export type FigureId =
  | "recovery"
  | "before-after"
  | "access"
  | "test-set"
  | "audit"
  | "forecast"
  | "agent-loop";

export type Project = {
  /** Address of the case study: /projects/<slug> */
  slug: string;
  name: string;
  /** One line that says what the project does. */
  tagline: string;
  /** Two or three sentences for the home page and the top of the case study. */
  summary: string;
  team: Team;
  period: string;
  code: Code;
  /** The running site, if there is one. */
  live?: { url: `https://${string}`; label: string };
  problem: string;
  built: string[];
  decisions: { title: string; text: string }[];
  results?: { title: string; text: string; points?: string[]; figure: FigureId };
  /** Known limits. Every project has some. */
  breaks: string[];
  taught: string;
  /** Tools Mohamed used himself. The skills section on the home page counts these. */
  stack: string[];
};
