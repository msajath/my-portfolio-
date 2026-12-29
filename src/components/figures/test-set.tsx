/** Final test of the EV battery model: 4,000 cars, one square each. Blue is healthy, orange is failing. */
const groups = [
  {
    title: "Alarm raised for 553 cars",
    failing: 259,
    healthy: 294,
    text: "259 batteries were failing. 294 were healthy, so these were false alarms.",
  },
  {
    title: "No alarm for 3,447 cars",
    failing: 18,
    healthy: 3429,
    text: "18 batteries were failing and got missed. 3,429 were healthy.",
  },
];

const columns = 80;
const size = 10;

/**
 * Covers `count` squares of the grid, starting after `start` squares, with up to three rectangles.
 * A pattern draws the squares, so 4,000 cars need only a handful of elements.
 */
function area(start: number, count: number) {
  const rectangles: { x: number; y: number; width: number; height: number }[] = [];
  let position = start;
  let left = count;
  while (left > 0) {
    const column = position % columns;
    const row = Math.floor(position / columns);
    const wide = Math.min(columns - column, left);
    const rows = column === 0 && left >= columns ? Math.floor(left / columns) : 1;
    rectangles.push({ x: column * size, y: row * size, width: wide * size, height: rows * size });
    position += wide * rows;
    left -= wide * rows;
  }
  return rectangles;
}

export function TestSet() {
  return (
    <figure>
      <div className="grid gap-7">
        {groups.map(({ title, failing, healthy, text }, index) => {
          const height = Math.ceil((failing + healthy) / columns) * size;
          return (
            <div key={title}>
              <h3 className="font-sans text-label font-medium">{title}</h3>
              <svg viewBox={`0 0 ${columns * size} ${height}`} className="mt-3 block w-full" aria-hidden="true">
                <defs>
                  {["failing", "working"].map((color) => (
                    <pattern
                      key={color}
                      id={`${color}-${index}`}
                      width={size}
                      height={size}
                      patternUnits="userSpaceOnUse"
                    >
                      <rect width={size - 1.8} height={size - 1.8} fill={`var(--color-${color})`} />
                    </pattern>
                  ))}
                </defs>
                {area(0, failing).map((rectangle) => (
                  <rect key={`${rectangle.x} ${rectangle.y}`} {...rectangle} fill={`url(#failing-${index})`} />
                ))}
                {area(failing, healthy).map((rectangle) => (
                  <rect key={`${rectangle.x} ${rectangle.y}`} {...rectangle} fill={`url(#working-${index})`} />
                ))}
              </svg>
              <p className="mt-2 font-sans text-small">{text}</p>
            </div>
          );
        })}
      </div>
      <figcaption>
        One square for each car in the final test. Orange batteries were failing, blue ones were healthy.
      </figcaption>
    </figure>
  );
}
