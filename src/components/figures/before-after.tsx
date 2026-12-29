/** Load tests of 23 December 2026, before and after the fixes. Times are in seconds. */
const measurements = [
  {
    title: "Finding donors for one request",
    before: { from: 4, to: 4, label: "4 s before" },
    after: { seconds: 0.6, label: "about 0.6 s after" },
  },
  {
    title: "Opening any page while 80 people sign in every second",
    before: { from: 4, to: 8, label: "4 to 8 s before" },
    after: { seconds: 0.03, label: "0.03 s after" },
  },
];

/** The longest bar takes 64% of the width, so its label fits next to it. */
const width = (seconds: number) => `${(seconds / 8) * 64}%`;

export function BeforeAfter() {
  return (
    <figure>
      <div className="grid gap-9 font-sans text-label">
        {measurements.map(({ title, before, after }) => (
          <div key={title}>
            <h3 className="font-medium">{title}</h3>
            <div className="mt-3 flex items-center gap-2.5">
              <div className="flex h-11 shrink-0" style={{ width: width(before.to) }}>
                <div className="bg-failing" style={{ width: `${(before.from / before.to) * 100}%` }} />
                <div className="flex-1 bg-failing/45" />
              </div>
              <span className="leading-tight">{before.label}</span>
            </div>
            <div className="mt-1 flex items-center gap-2.5">
              <div className="h-11 shrink-0 bg-working" style={{ width: width(after.seconds) }} />
              <span className="leading-tight">{after.label}</span>
            </div>
          </div>
        ))}
      </div>
      <figcaption>Measured on one laptop with 20,000 made-up donors in the database. Shorter is better.</figcaption>
    </figure>
  );
}
