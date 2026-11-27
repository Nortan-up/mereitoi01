import { Fragment, useEffect, useState } from "react";

import { EVENT, countdownParts, type CountdownParts } from "@/lib/event";

const LABELS: { key: keyof CountdownParts; label: string }[] = [
  { key: "days", label: "КҮН" },
  { key: "hours", label: "САҒАТ" },
  { key: "minutes", label: "МИНУТ" },
  { key: "seconds", label: "СЕКУНД" },
];

export function Countdown() {
  // Starts empty so the server and the first browser render match.
  const [parts, setParts] = useState<CountdownParts | null>(null);

  useEffect(() => {
    const target = Date.parse(EVENT.startsAt);
    const tick = () => setParts(countdownParts(target, Date.now()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="flex items-start justify-center gap-1.5" role="timer" aria-live="off">
      {LABELS.map(({ key, label }, i) => (
        <Fragment key={key}>
          {i > 0 && <span className="mt-4 font-serif text-2xl text-gold">:</span>}
          <div className="flex flex-col items-center gap-2">
            <div className="grid size-[4.25rem] place-items-center rounded-full border border-gold bg-card/60 shadow-badge">
              <span className="font-serif text-2xl font-medium tabular-nums text-primary">
                {parts ? String(parts[key]).padStart(2, "0") : "––"}
              </span>
            </div>
            <span className="text-[0.65rem] font-semibold tracking-[0.18em] text-muted-foreground">
              {label}
            </span>
          </div>
        </Fragment>
      ))}
    </div>
  );
}
