/** API audit of 10 November 2026: 120 checks in the order they ran, and the numbers of the three that failed. */
const checks = 120;
const failed = [25, 26, 94];

function Marks({ from, to }: { from: number; to: number }) {
  const numbers = Array.from({ length: to - from + 1 }, (_, index) => from + index);
  return (
    <div className="flex flex-1 gap-px sm:gap-0.5">
      {numbers.map((number) => (
        <span key={number} className={`h-16 flex-1 ${failed.includes(number) ? "bg-failing" : "bg-working"}`} />
      ))}
    </div>
  );
}

export function AuditStrip() {
  return (
    <figure>
      <div role="img" aria-label="117 of 120 checks passed. Checks 25, 26 and 94 failed." className="grid gap-2">
        <Marks from={1} to={checks / 2} />
        <Marks from={checks / 2 + 1} to={checks} />
      </div>
      <figcaption>
        120 checks in the order they ran. The orange ones failed: two about passwords for new accounts, one about a
        disabled account.
      </figcaption>
    </figure>
  );
}
