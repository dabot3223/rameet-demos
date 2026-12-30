"use client";

import { useEffect, useState } from "react";
import { DAY_NAMES, SESSIONS, clock, indiaNow, statusAt } from "@/lib/handstandHours";

const START = 5 * 60;
const END = 23 * 60;
const pct = (m: number) => `${((m - START) / (END - START)) * 100}%`;

export function HoursBoard() {
  const [now, setNow] = useState<{ day: number; minutes: number } | null>(null);

  useEffect(() => {
    const tick = () => setNow(indiaNow(new Date()));
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);

  const status = now && statusAt(now.day, now.minutes);
  const showMarker = now && now.day !== 0 && now.minutes >= START && now.minutes <= END;

  return (
    <div>
      <p className="min-h-[2em] text-xl sm:text-2xl font-medium" aria-live="polite">
        {status && now ? (
          <>
            <span className={status.open ? "text-[#f2561d]" : "text-white"}>{status.text}</span>
            <span className="text-white/60"> · {DAY_NAMES[now.day]}</span>
          </>
        ) : (
          <span className="text-white/60">Monday to Saturday</span>
        )}
      </p>

      <div className="relative mt-8 h-20 bg-[#2b2a28]" aria-hidden="true">
        {SESSIONS.map((s) => (
          <div key={s.name} className="absolute inset-y-0 flex items-end bg-[#f8fcfa] p-2 text-[#171615]" style={{ left: pct(s.open), width: `calc(${pct(s.close)} - ${pct(s.open)})` }}>Open</div>
        ))}
        {showMarker && <div className="absolute -inset-y-3 w-1 bg-[#f2561d]" style={{ left: pct(now.minutes) }} />}
      </div>

      <dl className="mt-8 grid gap-x-10 gap-y-6 sm:grid-cols-3">
        {SESSIONS.map((s) => (
          <div key={s.name}>
            <dt className="text-white/65">{s.name}</dt>
            <dd className="hs-display tnum mt-1 text-4xl">{clock(s.open)} to {clock(s.close)}</dd>
          </div>
        ))}
        <div>
          <dt className="text-white/65">Sunday</dt>
          <dd className="hs-display mt-1 text-4xl">Closed</dd>
        </div>
      </dl>
    </div>
  );
}
