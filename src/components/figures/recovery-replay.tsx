"use client";

import { useState } from "react";
import { RecoveryBands } from "./recovery-bands";

/** The animated bands of the home page. A new key mounts them again, which restarts the animation. */
export function RecoveryReplay() {
  const [run, setRun] = useState(0);

  return (
    <figure>
      <RecoveryBands key={run} animated />
      <div className="mt-5 flex flex-wrap items-start justify-between gap-x-16 gap-y-4 px-gutter">
        <figcaption className="mt-0">
          Blue is working and orange is failing, on this page and all others. The bands are drawn to scale and show one
          run on 28 December 2026. A script approved each fix at once. A person would take longer.
        </figcaption>
        <button
          type="button"
          onClick={() => setRun(run + 1)}
          className="needs-motion -my-2 py-2 font-sans text-small font-semibold text-working underline underline-offset-4 hover:decoration-2"
        >
          Replay at 60 times real speed
        </button>
      </div>
    </figure>
  );
}
