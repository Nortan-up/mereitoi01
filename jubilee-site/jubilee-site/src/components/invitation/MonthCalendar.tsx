import { Heart } from "lucide-react";

import { EVENT, WEEKDAYS_SHORT_KK, calendarWeeks, monthName } from "@/lib/event";

export function MonthCalendar() {
  const weeks = calendarWeeks(EVENT.year, EVENT.month);

  return (
    <div>
      <p className="font-script text-[2.6rem] text-primary">{monthName(EVENT.month)}</p>
      <div className="frame-gold mx-auto mt-6 max-w-[20rem] px-4 py-5">
        <div className="grid grid-cols-7 gap-y-2 text-center">
          {WEEKDAYS_SHORT_KK.map((d) => (
            <span key={d} className="pb-1 text-xs font-bold tracking-wider text-primary">
              {d}
            </span>
          ))}
          {weeks.flat().map((day, i) => (
            <span
              key={i}
              className="relative grid h-9 place-items-center font-serif text-base font-semibold tabular-nums"
            >
              {day === EVENT.day && (
                <Heart
                  aria-hidden="true"
                  strokeWidth={1}
                  className="absolute left-1/2 top-1/2 size-10 -translate-x-1/2 -translate-y-[46%] text-gold"
                />
              )}
              <span className="relative">{day ?? ""}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
