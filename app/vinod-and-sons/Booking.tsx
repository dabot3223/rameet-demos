"use client";

import { useRef, useState } from "react";
import { photo, type PhotoName } from "./photos";

const SERVICES = ["Haircut", "Hair wash", "Blow-dry", "Hair spa", "Keratin treatment", "Smoothening"];
const TIMES = ["Morning", "Afternoon", "Evening"];

const tile =
  "flex min-h-12 cursor-pointer items-center justify-center border-2 border-[#171c1a]/25 bg-white px-3 py-2 text-center has-checked:border-[var(--accent)] has-checked:bg-[var(--accent)] has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-[#171c1a]";

export function Booking({ ladies = "ladies", gents = "gents" }: { ladies?: PhotoName; gents?: PhotoName }) {
  const [who, setWho] = useState<"Ladies" | "Gents">("Ladies");
  const [picked, setPicked] = useState<string[]>(["Haircut"]);
  const [time, setTime] = useState("Evening");
  const [name, setName] = useState("");
  const [error, setError] = useState<"" | "name" | "service">("");
  const [ready, setReady] = useState(false);
  const nameRef = useRef<HTMLInputElement>(null);
  const serviceRef = useRef<HTMLInputElement>(null);

  const list = picked.length ? SERVICES.filter((s) => picked.includes(s)).join(", ").toLowerCase() : "(choose a service)";
  const message = `Hi Vinod & Sons, I'm ${name.trim() || "(your name)"}. I'd like to come in the ${time.toLowerCase()} for: ${list} (${who.toLowerCase()}). When are you free, and what will it cost?`;

  function change(fn: () => void) {
    fn();
    setReady(false);
    setError("");
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!picked.length) {
      setError("service");
      serviceRef.current?.focus();
    } else if (name.trim().length < 2) {
      setError("name");
      nameRef.current?.focus();
    } else setReady(true);
  }

  return (
    <form onSubmit={submit} noValidate className="grid gap-8 md:grid-cols-[0.8fr_1.2fr] md:gap-12">
      <div className={`${ladies === "ladies" ? "vs-frame" : "max-h-[46rem] overflow-hidden"} hidden md:block`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img key={who} {...photo(who === "Ladies" ? ladies : gents)} alt="" sizes="35vw" className="h-full w-full object-cover" />
      </div>
      <div className="grid gap-6">
        <fieldset>
          <legend className="text-lg font-semibold">Who is it for?</legend>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {(["Ladies", "Gents"] as const).map((w) => (
              <label key={w} className={tile}>
                <input type="radio" name="who" checked={who === w} onChange={() => change(() => setWho(w))} className="sr-only" />
                {w}
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset aria-describedby={error === "service" ? "service-error" : undefined}>
          <legend className="text-lg font-semibold">What would you like?</legend>
          <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {SERVICES.map((s, i) => (
              <label key={s} className={tile}>
                <input
                  ref={i === 0 ? serviceRef : undefined}
                  type="checkbox"
                  checked={picked.includes(s)}
                  onChange={() => change(() => setPicked((p) => (p.includes(s) ? p.filter((x) => x !== s) : [...p, s])))}
                  className="sr-only"
                />
                {s}
              </label>
            ))}
          </div>
          {error === "service" && <p id="service-error" role="alert" className="mt-2 text-[#a92f06]">Please choose at least one service.</p>}
        </fieldset>
        <fieldset>
          <legend className="text-lg font-semibold">When?</legend>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {TIMES.map((t) => (
              <label key={t} className={tile}>
                <input type="radio" name="time" checked={time === t} onChange={() => change(() => setTime(t))} className="sr-only" />
                {t}
              </label>
            ))}
          </div>
        </fieldset>
        <div>
          <label className="text-lg font-semibold" htmlFor="vs-name">Your name</label>
          <input
            id="vs-name"
            ref={nameRef}
            value={name}
            onChange={(e) => change(() => setName(e.target.value))}
            autoComplete="name"
            aria-invalid={error === "name"}
            aria-describedby={error === "name" ? "name-error" : undefined}
            className="mt-2 block h-12 w-full border-2 border-[#171c1a]/40 bg-white px-3 text-lg focus:border-[var(--accent)] focus:outline-none"
          />
          {error === "name" && <p id="name-error" role="alert" className="mt-2 text-[#a92f06]">Please enter your name.</p>}
        </div>
        <div>
          <p className="text-lg font-semibold">Message to the salon</p>
          <p className="vs-message mt-2 break-words bg-[#dff2d8] p-4 text-lg">{message}</p>
        </div>
        <button type="submit" className="min-h-13 bg-[#171c1a] px-6 py-3 text-lg font-semibold text-white hover:bg-[var(--accent)] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#171c1a]">
          Send on WhatsApp
        </button>
        <p role="status" className="empty:hidden">
          {ready && "This is a sample, so nothing was sent. On the finished website, this button opens WhatsApp with the message above addressed to the salon."}
        </p>
      </div>
    </form>
  );
}
