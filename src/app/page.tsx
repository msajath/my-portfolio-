import { RecoveryReplay } from "@/components/figures/recovery-replay";
import { ProjectRow, ProjectWithFigure } from "@/components/project-entry";
import { inWords } from "@/content/describe";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import { skillGroups } from "@/content/skills";

const [lead, ...others] = projects;
const withFigure = others.slice(0, 4);
const inShort = others.slice(4);

const teamProjects = projects.filter(({ team }) => team.kind === "team").length;
const assistedProjects = projects.filter(({ team }) => team.kind === "solo" && team.aiAssistant === "yes").length;

export default function HomePage() {
  return (
    <>
      <section className="pt-20 md:pt-28">
        <div className="px-gutter">
          <h1 className="text-display">
            {site.headline.map((line) => (
              <span key={line} className="block">
                {line}{" "}
              </span>
            ))}
          </h1>
          <p className="mt-8 max-w-[47rem] text-lead">{site.intro}</p>
        </div>
        <div className="mt-12 md:mt-16">
          <RecoveryReplay />
        </div>
      </section>

      <section id="projects" aria-label="Projects" className="scroll-mt-10 px-gutter pt-20 md:pt-28">
        <ProjectRow project={lead} large />
        <div className="mt-28 grid gap-28 md:mt-40 md:gap-40">
          {withFigure.map((project) => (
            <ProjectWithFigure key={project.slug} project={project} />
          ))}
        </div>
        <div className="mt-28 grid gap-16 md:mt-40">
          {inShort.map((project) => (
            <ProjectRow key={project.slug} project={project} />
          ))}
        </div>
      </section>

      <section id="skills" className="scroll-mt-10 px-gutter pt-28 md:pt-40">
        <h2 className="text-heading">Skills</h2>
        <p className="mt-4 max-w-[38rem]">
          One square for each of the {inWords(projects.length)} projects in which I used it.
        </p>
        <div className="mt-12 grid gap-x-16 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map(({ title, tools }) => (
            <div key={title}>
              <h3 className="text-label">{title}</h3>
              <ul className="mt-3 grid gap-1.5 font-sans text-label">
                {tools.map(({ name, count }) => (
                  <li key={name} className="flex items-center justify-between gap-4">
                    {name}
                    <span className="flex gap-1" aria-hidden="true">
                      {Array.from({ length: count }, (_, index) => (
                        <span key={index} className="size-3 bg-working" />
                      ))}
                    </span>
                    <span className="sr-only">
                      in {inWords(count)} {count === 1 ? "project" : "projects"}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section id="about" className="scroll-mt-10 px-gutter pt-28 md:pt-40">
        <div className="grid gap-x-20 gap-y-8 lg:grid-cols-[5fr_7fr]">
          <h2 className="text-heading">How I work</h2>
          <div className="grid max-w-[38rem] gap-5">
            <p>
              I test my projects by breaking them. I stop their databases, flood them with requests and attack them,
              because that shows problems that ordinary tests miss.
            </p>
            <p>
              Every number on this site comes from a report in the project itself. Every case study also says where the
              project still breaks.
            </p>
            <p>
              {capitalize(inWords(teamProjects))} of the {inWords(projects.length)} projects were team work, and their
              pages say which part was mine. I built {inWords(assistedProjects)} others with an AI coding assistant, and
              their pages say that too.
            </p>
          </div>
        </div>
        {site.education.length > 0 && (
          <div className="mt-20 grid gap-x-20 gap-y-8 lg:grid-cols-[5fr_7fr]">
            <h2 className="text-heading">Education</h2>
            <ul className="grid max-w-[38rem] gap-8">
              {site.education.map(({ title, place, period, note }) => (
                <li key={title}>
                  <h3 className="text-sub">{title}</h3>
                  <p className="font-sans text-label text-slate">
                    {place}, {period}
                  </p>
                  {note && <p className="mt-2">{note}</p>}
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>
    </>
  );
}

function capitalize(text: string) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}
