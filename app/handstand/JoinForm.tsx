"use client";

import { useRef, useState } from "react";

const GOALS = ["Start from zero", "Lose weight", "Build strength", "Get back into it"];
const TIMES = ["Morning", "Evening"];

export function JoinForm() {
  const [name, setName] = useState("");
  const [goal, setGoal] = useState(GOALS[0]);
  const [time, setTime] = useState(TIMES[0]);
  const [error, setError] = useState("");
  const [ready, setReady] = useState(false);
  const nameRef = useRef<HTMLInputElement>(null);

  const message = `Hi HANDSTAND, I'm ${name.trim() || "(your name)"}. I'd like to join in the ${time.toLowerCase()}. My goal: ${goal.toLowerCase()}. What are your plans and prices?`;

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError("Please enter your name.");
      nameRef.current?.focus();
      return;
    }
    setReady(true);
  }

  const choices = (legend: string, group: string, options: string[], value: string, set: (v: string) => void) => (
    <fieldset>
      <legend className="font-medium">{legend}</legend>
      <div className="mt-2 grid grid-cols-2 gap-2">
        {options.map((o) => (
          <label key={o} className="flex min-h-12 cursor-pointer items-center justify-center border-2 border-[#171615]/25 px-3 py-2 text-center has-checked:border-[#171615] has-checked:bg-[#171615] has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-[#171615]">
            <input type="radio" name={group} value={o} checked={value === o} onChange={() => { set(o); setReady(false); }} className="sr-only" />
            {o}
          </label>
        ))}
      </div>
    </fieldset>
  );

  return (
    <form onSubmit={submit} noValidate className="grid gap-6 bg-[#f8fcfa] p-5 text-[#171615] sm:p-8">
      <label className="font-medium">
        Your name
        <input
          ref={nameRef}
          value={name}
          onChange={(e) => { setName(e.target.value); setError(""); setReady(false); }}
          autoComplete="name"
          aria-invalid={!!error}
          aria-describedby={error ? "join-error" : undefined}
          className="mt-2 block h-12 w-full border-2 border-[#171615]/40 bg-white px-3 text-lg font-normal focus:border-[#171615] focus:outline-none"
        />
      </label>
      {error && <p id="join-error" role="alert" className="-mt-4 text-[#a92f06]">{error}</p>}
      {choices("What do you want to do?", "goal", GOALS, goal, setGoal)}
      {choices("When would you train?", "time", TIMES, time, setTime)}
      <div>
        <p className="font-medium">Message to the gym</p>
        <p className="mt-2 break-words bg-[#dff2d8] p-4">{message}</p>
      </div>
      <button type="submit" className="min-h-13 bg-[#171615] px-6 py-3 text-lg font-semibold text-white hover:bg-[#33312e] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#171615]">
        Send on WhatsApp
      </button>
      <p role="status" className="empty:hidden">
        {ready && "This is a sample, so nothing was sent. On the finished website, this button opens WhatsApp with the message above addressed to HANDSTAND."}
      </p>
    </form>
  );
}
