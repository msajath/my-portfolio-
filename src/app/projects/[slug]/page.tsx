import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Figure } from "@/components/figures";
import { ProjectFacts } from "@/components/project-facts";
import { getNextProject, getProject, projects } from "@/content/projects";

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

/** Any other address shows the not-found page. */
export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return { title: project.name, description: `${project.tagline}. A case study with results and known limits.` };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const { name, tagline, summary, team, problem, built, decisions, results, breaks, taught, stack } = project;
  const next = getNextProject(slug);

  return (
    <article className="px-gutter pt-20 md:pt-28">
      <h1 className="text-display">{name}</h1>
      <p className="mt-5 max-w-[32ch] font-sans text-lead leading-snug text-slate">{tagline}</p>

      <div className="mt-14 grid gap-x-20 gap-y-12 lg:grid-cols-[8fr_4fr]">
        <p className="max-w-[42rem] text-lead">{summary}</p>
        <ProjectFacts project={project} />
      </div>

      <div className="mt-24 grid gap-20 md:mt-32">
        <Part title="The problem">
          <p>{problem}</p>
        </Part>
        {team.kind === "team" && (
          <Part title="My part">
            <p>{team.myPart}</p>
          </Part>
        )}
        <Part title="What I built">
          <List items={built} />
        </Part>
        <Part title="Decisions">
          <div className="grid gap-9">
            {decisions.map(({ title, text }) => (
              <div key={title}>
                <h3 className="text-sub">{title}</h3>
                <p className="mt-2">{text}</p>
              </div>
            ))}
          </div>
        </Part>
      </div>

      {results && (
        <section className="mt-28 grid gap-x-20 gap-y-6 md:mt-36 lg:grid-cols-[4fr_8fr]">
          <h2 className="text-heading">{results.title}</h2>
          <div className="max-w-[42rem] lg:pt-2">
            <p>{results.text}</p>
            {results.points && (
              <div className="mt-5">
                <List items={results.points} />
              </div>
            )}
          </div>
          {/* The recovery bands need the full width. The other figures line up with the text. */}
          <div className={`mt-8 ${results.figure === "recovery" ? "lg:col-span-2" : "lg:col-start-2"}`}>
            <Figure id={results.figure} />
          </div>
        </section>
      )}

      <section className="-mx-(--gutter) mt-28 bg-failing px-gutter py-20 md:mt-36 md:py-24">
        <div className="grid gap-x-20 gap-y-8 lg:grid-cols-[4fr_8fr]">
          <h2 className="text-heading">Where it breaks</h2>
          <div className="max-w-[42rem]">
            <List items={breaks} />
          </div>
        </div>
      </section>

      <div className="mt-24 grid gap-20 md:mt-32">
        <Part title="What it taught me">
          <p className="text-lead">{taught}</p>
        </Part>
        <Part title="Tools I used">
          <p>{stack.join(", ")}</p>
        </Part>
        <Part title="Next project">
          <p className="font-sans text-heading font-semibold">
            <Link href={`/projects/${next.slug}`} className="text-working">
              {next.name}
            </Link>
          </p>
          <p className="mt-3 font-sans text-sub text-slate">{next.tagline}</p>
        </Part>
      </div>
    </article>
  );
}

function Part({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-x-20 gap-y-4 lg:grid-cols-[4fr_8fr]">
      <h2 className="max-lg:text-heading lg:text-sub">{title}</h2>
      <div className="max-w-[42rem]">{children}</div>
    </section>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-3.5">
      {items.map((item) => (
        <li key={item} className="grid grid-cols-[0.625rem_1fr] gap-x-4">
          <span aria-hidden="true" className="mt-[0.6em] size-2.5 bg-current" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
