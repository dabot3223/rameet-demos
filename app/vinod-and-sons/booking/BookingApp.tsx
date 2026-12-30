"use client";

import { useEffect, useState } from "react";
import { clock, indiaNow } from "@/lib/handstandHours";
import { SERVICES } from "../data";
import { photo } from "../photos";

export type Day = { key: string; week: string; date: string; closed: boolean; today: boolean };
export const HOURS = Array.from({ length: 13 }, (_, i) => (9 + i) * 60);

export function nextDays(now: Date): Day[] {
  const base = now.getTime() + 330 * 60_000;
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(base + i * 86_400_000);
    const f = (o: Intl.DateTimeFormatOptions) => d.toLocaleDateString("en-IN", { ...o, timeZone: "UTC" });
    return { key: d.toISOString().slice(0, 10), week: f({ weekday: "short" }), date: f({ day: "numeric", month: "short" }), closed: d.getUTCDay() === 1, today: i === 0 };
  });
}

const chip =
  "flex min-h-12 cursor-pointer items-center justify-center border-2 border-[#171c1a]/35 bg-white px-4 py-2 text-center text-[#171c1a] has-checked:border-[#171c1a] has-checked:bg-[#171c1a] has-checked:font-bold has-checked:text-white has-disabled:cursor-not-allowed has-disabled:border-transparent has-disabled:bg-black/6 has-disabled:text-[#171c1a]/75 has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-[#171c1a]";

export function BookingApp() {
  const [days, setDays] = useState<Day[]>([]);
  const [minutes, setMinutes] = useState(0);
  const [who, setWho] = useState<"Ladies" | "Gents">("Ladies");
  const [picked, setPicked] = useState<string[]>([]);
  const [day, setDay] = useState("");
  const [hour, setHour] = useState<number | null>(null);
  const [name, setName] = useState("");
  const [note, setNote] = useState("");

  useEffect(() => {
    const now = new Date();
    const list = nextDays(now);
    const mins = indiaNow(now).minutes;
    setDays(list);
    setMinutes(mins);
    setDay((list.find((d) => !d.closed && !(d.today && mins >= HOURS[12])) ?? list[1]).key);
  }, []);

  const chosen = days.find((d) => d.key === day);
  const past = (h: number) => !!chosen?.today && h <= minutes;
  const missing = !picked.length ? "Choose at least one service." : hour === null ? "Choose a time." : name.trim().length < 2 ? "Enter your name." : "";
  const touch = (fn: () => void) => { fn(); setNote(""); };

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        setNote(missing || "This is a sample, so nothing was sent. On the finished website, this opens WhatsApp with your slip ready to send to the salon.");
      }}
      className="mx-auto max-w-6xl pb-14 sm:px-5 sm:pb-20"
    ><div className="grid bg-[#fffdf6] lg:grid-cols-[1.7fr_1fr]"
    >
      <div className="grid content-start divide-y-2 divide-dotted divide-[#171c1a]/30 px-5 sm:px-10 [&>fieldset]:min-w-0 [&>fieldset]:py-7 sm:[&>fieldset]:py-9">
        <fieldset>
          <legend className="vs-h float-left mb-3 w-full text-3xl sm:text-4xl">Who is it for?</legend>
          <div className="clear-both grid grid-cols-2 gap-3">
            {(["Ladies", "Gents"] as const).map((w) => (
              <label key={w} className="group relative block h-48 cursor-pointer overflow-hidden outline-[#171c1a] has-checked:outline-5 has-focus-visible:outline-5 has-focus-visible:outline-[#171c1a] sm:h-72">
                <input type="radio" name="who" checked={who === w} onChange={() => touch(() => setWho(w))} className="sr-only" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img {...photo(w === "Ladies" ? "yellowWall" : "checked")} alt="" sizes="(min-width: 1024px) 340px, 46vw" className="h-full w-full object-cover object-[50%_30%]" />
                <span className="absolute inset-x-0 bottom-0 bg-white py-2 text-center text-xl font-bold group-has-checked:bg-[#171c1a] group-has-checked:text-white">{w}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="vs-h float-left mb-3 w-full text-3xl sm:text-4xl">What would you like?</legend>
          <div className="clear-both flex flex-wrap gap-3 text-xl">
            {SERVICES.map((s) => (
              <label key={s} className={chip}>
                <input type="checkbox" checked={picked.includes(s)} onChange={() => touch(() => setPicked((p) => (p.includes(s) ? p.filter((x) => x !== s) : [...p, s])))} className="sr-only" />
                {s}
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="vs-h float-left mb-3 w-full text-3xl sm:text-4xl">Which day?</legend>
          <div className="clear-both grid min-h-20 grid-cols-3 gap-3 sm:grid-cols-4">
            {days.map((d) => (
              <label key={d.key} className={`${chip} min-h-20 flex-col px-1 leading-tight`}>
                <input type="radio" name="day" disabled={d.closed} checked={day === d.key} onChange={() => touch(() => { setDay(d.key); setHour(null); })} className="sr-only" />
                <span className="text-xl">{d.today ? "Today" : d.week}</span>
                <span className="text-base font-normal">{d.closed ? "Closed" : d.date}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="vs-h float-left mb-3 w-full text-3xl sm:text-4xl">What time?</legend>
          <div className="clear-both grid grid-cols-3 gap-3 text-xl sm:grid-cols-5">
            {HOURS.map((h) => (
              <label key={h} className={`${chip} min-h-14 px-1`}>
                <input type="radio" name="hour" disabled={past(h)} checked={hour === h} onChange={() => touch(() => setHour(h))} className="sr-only" />
                {clock(h)}
              </label>
            ))}
          </div>
          <p className="mt-3">The salon confirms your time on WhatsApp.</p>
        </fieldset>
      </div>

      <div className="bg-[#171c1a] px-5 py-8 sm:px-8 sm:py-10">
        <div className="vs-slip lg:sticky lg:top-12 px-6 pt-6 pb-10 text-[#171c1a]">
          <p className="vs-sign text-4xl">Vinod &amp; Sons</p>
          <dl className="mt-5 grid gap-3">
            {[
              ["For", who],
              ["Service", picked.length ? SERVICES.filter((s) => picked.includes(s)).join(", ") : "Not chosen yet"],
              ["Day", chosen ? `${chosen.week}, ${chosen.date}` : "Not chosen yet"],
              ["Time", hour === null ? "Not chosen yet" : clock(hour)],
            ].map(([k, v]) => (
              <div key={k} className="grid grid-cols-[5rem_1fr] border-b-2 border-dotted border-[#171c1a]/30 pb-2">
                <dt className="text-[#171c1a]/70">{k}</dt>
                <dd className="text-xl leading-tight font-bold">{v}</dd>
              </div>
            ))}
          </dl>
          <label className="mt-5 block">
            Your name
            <input value={name} onChange={(e) => touch(() => setName(e.target.value))} autoComplete="name" className="mt-1 block h-12 w-full border-2 border-[#171c1a]/40 bg-white px-3 text-xl focus:border-[#171c1a] focus:outline-none" />
          </label>
          <button type="submit" className="mt-5 min-h-14 w-full bg-[#171c1a] px-5 text-xl font-bold text-white hover:bg-[#3d4642] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#171c1a]">Send on WhatsApp</button>
          <p role="status" className="mt-3 empty:hidden">{note}</p>
        </div>
      </div>
    </div></form>
  );
}
