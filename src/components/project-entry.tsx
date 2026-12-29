import Link from "next/link";
import { describeTeam } from "@/content/describe";
import type { Project } from "@/content/types";
import { Figure } from "./figures";

/** Text on the left, the figure with the main result on the right. */
export function ProjectWithFigure({ project }: { project: Project }) {
  return (
    <article className="grid gap-x-20 gap-y-12 lg:grid-cols-[5fr_7fr]">
      <div>
        <h2 className="text-heading">{project.name}</h2>
        <p className="mt-2 font-sans text-sub text-slate">{project.tagline}</p>
        <div className="mt-6">
          <ProjectText project={project} />
        </div>
      </div>
      {project.results && <Figure id={project.results.figure} />}
    </article>
  );
}

/** Name on the left, text on the right, no figure. */
export function ProjectRow({ project, large = false }: { project: Project; large?: boolean }) {
  return (
    <article className="grid gap-x-20 gap-y-6 lg:grid-cols-[5fr_7fr]">
      <div>
        <h2 className={large ? "text-heading" : "text-lead tracking-tight"}>{project.name}</h2>
        <p className={`font-sans text-slate ${large ? "mt-2 text-sub" : "mt-1 text-label"}`}>{project.tagline}</p>
      </div>
      <div className={large ? "lg:pt-2.5" : "lg:pt-1"}>
        <ProjectText project={project} />
      </div>
    </article>
  );
}

function ProjectText({ project }: { project: Project }) {
  const { slug, name, summary, team, period, code, live } = project;

  return (
    <div className="max-w-[38rem]">
      <p>{summary}</p>
      <p className="mt-4 font-sans text-small text-slate">
        {describeTeam(team)}. {period}.{code.access === "private" && " Private code."}
      </p>
      <ul className="mt-4 flex flex-wrap gap-x-7 gap-y-3 font-sans text-label font-semibold text-working">
        <li>
          <Link href={`/projects/${slug}`}>
            Read the case study<span className="sr-only"> of {name}</span>
          </Link>
        </li>
        {live && (
          <li>
            <a href={live.url}>
              Open the site<span className="sr-only"> of {name}</span>
            </a>
          </li>
        )}
        {code.access === "public" && (
          <li>
            <a href={code.url}>
              Code on GitHub<span className="sr-only"> of {name}</span>
            </a>
          </li>
        )}
      </ul>
    </div>
  );
}
