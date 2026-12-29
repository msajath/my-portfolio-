/** Order of work in the research agents. Bars show who works when. Their length means nothing. */
const lanes: { agent: string; task: string; bars: { from: number; to: number; optional?: boolean }[] }[] = [
  { agent: "Planner", task: "asks four questions", bars: [{ from: 1, to: 3 }] },
  { agent: "Researcher", task: "searches and reads", bars: [{ from: 3, to: 6 }] },
  { agent: "Researcher", task: "searches and reads", bars: [{ from: 3, to: 7 }] },
  { agent: "Researcher", task: "starts when one is done", bars: [{ from: 6, to: 9 }] },
  { agent: "Researcher", task: "starts when one is done", bars: [{ from: 7, to: 9 }] },
  { agent: "Writer", task: "writes, and rewrites once", bars: [{ from: 9, to: 11 }, { from: 12, to: 14, optional: true }] },
  { agent: "Reviewer", task: "says yes or no", bars: [{ from: 11, to: 12 }, { from: 14, to: 15, optional: true }] },
];

export function AgentLoop() {
  return (
    <figure>
      <ol className="grid gap-1 font-sans text-small sm:text-label">
        {lanes.map(({ agent, task, bars }, index) => (
          <li key={index} className="grid grid-cols-[minmax(9.5rem,2fr)_3fr] items-center gap-x-4 sm:grid-cols-[2fr_3fr]">
            <span className="leading-tight">
              <span className="font-semibold">{agent}</span> <span className="block text-slate">{task}</span>
            </span>
            <span className="grid h-12 grid-cols-[repeat(14,1fr)] bg-haze" aria-hidden="true">
              {bars.map(({ from, to, optional }) => (
                <span
                  key={from}
                  className={optional ? "border-2 border-dashed border-working" : "bg-working"}
                  style={{ gridColumn: `${from} / ${to}`, gridRow: 1 }}
                />
              ))}
            </span>
          </li>
        ))}
      </ol>
      <figcaption>Who works when, from left to right. The dashed part happens only if the reviewer says no.</figcaption>
    </figure>
  );
}
