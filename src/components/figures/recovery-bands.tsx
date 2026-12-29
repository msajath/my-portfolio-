import type { CSSProperties } from "react";

/** Live run of 28 December 2026. Seconds count from the moment the incident was opened. */
export const recoveries = [
  { failure: "Bad release", seconds: 84, fix: "Rolled back the release" },
  { failure: "Memory leak", seconds: 35, fix: "Restarted the pod" },
  { failure: "Service stopped", seconds: 83, fix: "Started two new copies" },
  { failure: "Too much load", seconds: 119, fix: "Added more copies" },
  { failure: "Wrong setting", seconds: 85, fix: "Rolled back the setting" },
  { failure: "False alarm", seconds: 77, fix: "Nothing to fix" },
];

export function RecoveryBands({ animated = false }: { animated?: boolean }) {
  return (
    <ul className={`grid gap-1 font-sans text-small md:text-label ${animated ? "bands-animated" : ""}`}>
      {recoveries.map(({ failure, seconds, fix }) => (
        <li key={failure} className="band" style={{ "--seconds": seconds } as CSSProperties}>
          <span className="flex flex-col justify-center bg-working py-2 pr-3 pl-(--gutter) text-paper md:min-h-12">
            <span className="font-semibold">{failure}</span>
            <span className="sr-only">, recovered after </span>
            <span aria-hidden="true" className="md:hidden">
              {fix}
            </span>
          </span>
          <span className="band-failing flex items-center bg-failing px-1.5 font-semibold whitespace-nowrap text-ink md:px-3">
            {seconds} s
          </span>
          <span className="band-rest flex items-center bg-working text-paper md:pr-(--gutter) md:pl-3">
            <span className="sr-only">. </span>
            <span className="max-md:sr-only">{fix}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

export function RecoveryFigure() {
  return (
    <figure className="-mx-(--gutter)">
      <RecoveryBands />
      <figcaption className="mx-(--gutter)">
        One run of each failure, drawn to scale. The time starts when the platform opens the incident.
      </figcaption>
    </figure>
  );
}
