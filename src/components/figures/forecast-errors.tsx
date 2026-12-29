/**
 * Forecast test of Construction SCM: average error as a share of the average demand.
 * Order of the values: steady, sudden jump, slow rise, weekly rhythm, irregular.
 */
const methods = [
  { name: "Smoothing, my choice", note: "recent days count more", errors: [6.1, 7.6, 13.9, 5.7, 46.7], chosen: true },
  { name: "Average of all days", note: "every day counts the same", errors: [5.7, 69.8, 61.2, 5.7, 48.3], chosen: false },
  { name: "Average of the last 7 days", note: "older days don’t count", errors: [8.3, 7.5, 13.5, 7.8, 78.6], chosen: false },
];

const axis = [0, 20, 40, 60, 80];
const position = (percent: number) => `${(percent / 80) * 100}%`;

export function ForecastErrors() {
  return (
    <figure>
      <div className="grid gap-7 pr-2.5 pl-2.5 font-sans text-label">
        {methods.map(({ name, note, errors, chosen }) => {
          const worst = Math.max(...errors);
          return (
            <div key={name}>
              <div className="-mx-2.5 flex flex-wrap items-baseline justify-between gap-x-6">
                <h3 className="font-medium">
                  {name} <span className="font-normal text-slate">({note})</span>
                </h3>
                <p className="font-semibold">Worst case {Math.round(worst)}%</p>
              </div>
              <div className="relative mt-2 h-8" aria-hidden="true">
                <div className="absolute inset-x-[-0.625rem] top-1/2 h-8 -translate-y-1/2 bg-haze" />
                {errors.map((error, index) => (
                  <span
                    key={index}
                    className={`absolute top-1/2 size-5 -translate-1/2 rounded-full ${chosen ? "bg-working" : "bg-slate"} ${
                      error === worst ? "" : "opacity-45"
                    }`}
                    style={{ left: position(error) }}
                  />
                ))}
              </div>
              <p className="sr-only">
                Error for steady demand {errors[0]}%, a sudden jump {errors[1]}%, a slow rise {errors[2]}%, a weekly rhythm{" "}
                {errors[3]}%, irregular demand {errors[4]}%.
              </p>
            </div>
          );
        })}
        <div className="relative -mt-4 h-6 text-small text-slate" aria-hidden="true">
          {axis.map((percent) => (
            <span key={percent} className="absolute -translate-x-1/2" style={{ left: position(percent) }}>
              {percent}%
            </span>
          ))}
        </div>
      </div>
      <figcaption>
        Each dot is the average error for one pattern of demand, over 50 simulated runs. Further left is better.
      </figcaption>
    </figure>
  );
}
