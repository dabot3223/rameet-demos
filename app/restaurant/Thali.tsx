"use client";

import { useState } from "react";
import { photo } from "./data";

/** x and y are percentages of the uncropped photo. */
const PARTS = [
  { name: "Fried fish", text: "Whichever small fish came in that morning, in masala.", x: 55, y: 36 },
  { name: "Fish cutlet", text: "Crumb-fried, crisp outside.", x: 63, y: 48 },
  { name: "Fish curry", text: "Coconut, red chilli and tirphal. Pour it over the rice.", x: 36, y: 57 },
  { name: "Red rice", text: "Short, thick grains that hold the curry.", x: 54, y: 72 },
  { name: "Sol kadhi", text: "Kokum and coconut milk. Keep it for the end.", x: 83, y: 59 },
];

export function Thali() {
  const [at, setAt] = useState(2);
  return (
    <div className="items-center md:grid md:grid-cols-2 md:gap-16">
      {/* On phones the photo is cropped to the plate and stays in view while the list scrolls. */}
      <div className="sticky top-0 z-10 -mx-5 aspect-[1/0.86] overflow-hidden md:static md:mx-0 md:aspect-auto">
        <div className="relative -mt-[37%] md:mt-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img {...photo("thali")} sizes="(min-width: 768px) 45vw, 100vw" width={900} height={1200} loading="lazy" className="block h-auto w-full" />
        <span aria-hidden="true" className="tp-ring" style={{ left: `${PARTS[at].x}%`, top: `${PARTS[at].y}%` }} />
        </div>
      </div>
      <div className="mt-8 md:mt-0">
        <h2 className="tp-display text-5xl sm:text-7xl">What&apos;s on the fish thali</h2>
        <ul className="mt-8">
          {PARTS.map((p, i) => (
            <li key={p.name}>
              <button type="button" aria-pressed={at === i} onClick={() => setAt(i)} onMouseEnter={() => setAt(i)} className={`w-full px-4 py-3 text-left ${at === i ? "bg-[var(--kokum)] text-white" : "hover:bg-[var(--pink)]"}`}>
                <span className="block text-xl font-semibold">{p.name}</span>
                <span className="block text-lg">{p.text}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
