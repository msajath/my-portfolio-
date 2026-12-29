import type { Project } from "@/content/types";
import { describeTeam } from "@/content/describe";

/** Who built it, when, and where to see it. */
export function ProjectFacts({ project }: { project: Project }) {
  const { team, period, code, live } = project;

  return (
    <dl className="grid gap-4 font-sans text-label">
      <Fact term="Built">{describeTeam(team)}</Fact>
      <Fact term="When">{period}</Fact>
      {live && (
        <Fact term="Live site">
          <a href={live.url} className="text-working">
            {live.label}
          </a>
        </Fact>
      )}
      <Fact term="Code">
        {code.access === "public" ? (
          <a href={code.url} className="wrap-anywhere text-working">
            {code.url.replace("https://github.com/", "")} on GitHub
          </a>
        ) : (
          "Private"
        )}
      </Fact>
    </dl>
  );
}

function Fact({ term, children }: { term: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="text-small text-slate">{term}</dt>
      <dd>{children}</dd>
    </div>
  );
}
