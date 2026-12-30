"use client";

import { useEffect, useRef, useState } from "react";
import { clock, indiaNow } from "@/lib/handstandHours";
import { HOURS, nextDays } from "../booking/BookingApp";
import { MAPS, SERVICES } from "../data";

type Msg = { id: number; from: "salon" | "me" | "phone"; text: string; link?: string };
type Step = "menu" | "who" | "service" | "day" | "part" | "hour" | "name" | "check" | "staff" | "other" | "offer" | "done";
type Draft = { who?: string; service?: string; day?: string; dayKey?: string; hour?: number; name?: string };

// WhatsApp allows 3 reply buttons, or a list of up to 10 rows. This sample keeps to that.
const MENU = ["Book a time", "Prices", "Hours and address"];
const PARTS: [string, number, number][] = [["Morning", 9, 12], ["Afternoon", 12, 17], ["Evening", 17, 22]];
const HELLO = "Hello! This is Vinod & Sons, hair and beauty for ladies and gents. How can we help?";
const HOURS_TEXT = "We are open 9 AM to 10 PM, Tuesday to Sunday. Closed on Monday.\n\nFirst floor, Vasco Arcade, beside the Fish Market, near Al-Shama Hotel, Vaddem, Vasco da Gama.";
const PRICES_TEXT = `${SERVICES.map((s) => `${s}: ₹ your price`).join("\n")}\n\nThe salon's own prices go here.`;

function openDays() {
  const now = new Date();
  const minutes = indiaNow(now).minutes;
  return nextDays(now)
    .filter((d) => !d.closed && !(d.today && minutes >= HOURS[HOURS.length - 1]))
    .map((d) => ({ key: d.key, today: d.today, label: `${d.today ? "Today" : d.week}, ${d.date}` }));
}
function openHours(dayKey?: string) {
  const today = openDays().find((d) => d.today)?.key === dayKey;
  const minutes = indiaNow(new Date()).minutes;
  return HOURS.filter((h) => !today || h > minutes);
}
const inPart = (h: number, p: [string, number, number]) => h >= p[1] * 60 && h < p[2] * 60;

export function Chat() {
  const [log, setLog] = useState<Msg[]>([{ id: 0, from: "salon", text: HELLO }]);
  const [step, setStep] = useState<Step>("menu");
  const [part, setPart] = useState("");
  const [draft, setDraft] = useState<Draft>({});
  const [text, setText] = useState("");
  const [typing, setTyping] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const timer = useRef(0);
  const count = useRef(1);

  useEffect(() => {
    box.current?.scrollTo({ top: box.current.scrollHeight });
  }, [log, typing, step]);
  useEffect(() => () => clearTimeout(timer.current), []);

  const add = (from: Msg["from"], t: string, link?: string) => setLog((l) => [...l, { id: count.current++, from, text: t, link }]);
  const reply = (next: Step, t: string, link?: string, from: Msg["from"] = "salon") => {
    setTyping(true);
    timer.current = window.setTimeout(() => {
      setTyping(false);
      add(from, t, link);
      setStep(next);
    }, 650);
  };
  const when = (d: Draft) => `${d.day}, ${clock(d.hour!)}`;

  function options(): string[] {
    if (step === "menu" || step === "done") return MENU;
    if (step === "who") return ["Ladies", "Gents"];
    if (step === "service") return SERVICES;
    if (step === "day") return openDays().map((d) => d.label);
    if (step === "part") return PARTS.filter((p) => openHours(draft.dayKey).some((h) => inPart(h, p))).map((p) => p[0]);
    if (step === "hour" || step === "other") {
      const hours = openHours(draft.dayKey);
      if (step === "other") return hours.filter((h) => h !== draft.hour).sort((a, b) => Math.abs(a - draft.hour!) - Math.abs(b - draft.hour!)).slice(0, 3).sort((a, b) => a - b).map(clock);
      return hours.filter((h) => inPart(h, PARTS.find((p) => p[0] === part)!)).map(clock);
    }
    if (step === "check") return ["Send request", "Start again"];
    if (step === "offer") return ["Yes, that works", "Choose another day"];
    if (step === "staff") return ["Accept", "Offer another time"];
    return [];
  }

  const confirmed = () => `Confirmed, ${draft.name}. See you ${when(draft)} for: ${draft.service!.toLowerCase()}.\n\nWe will send you a reminder before you come. Need to change it? Just reply here.`;

  function answer(said: string) {
    const t = said.trim();
    if (!t || typing) return;
    const low = t.toLowerCase();
    const pick = options().find((o) => o.toLowerCase() === low);

    if (step === "staff") {
      if (pick === "Accept") {
        add("phone", "Accepted by the salon.");
        reply("done", confirmed());
      } else if (pick) {
        setStep("other");
      }
      return;
    }
    if (step === "other") {
      const h = HOURS.find((x) => clock(x) === pick);
      if (h === undefined) return;
      const next = { ...draft, hour: h };
      setDraft(next);
      add("phone", `The salon offered ${clock(h)}.`);
      reply("offer", `Sorry, that time is full. Can you come ${when(next)} instead?`);
      return;
    }

    add("me", t);
    if (step === "name") {
      if (t.length < 2) return reply("name", "Please type your name.");
      const next = { ...draft, name: t.slice(0, 40) };
      setDraft(next);
      return reply("check", `Please check:\n\nName: ${next.name}\nFor: ${next.who}\nService: ${next.service}\nTime: ${when(next)}\n\nShall I send this to the salon?`);
    }
    if (pick) {
      if (step === "who") { setDraft({ who: pick }); return reply("service", "What would you like?"); }
      if (step === "service") { setDraft({ ...draft, service: pick }); return reply("day", "Which day?"); }
      if (step === "day") { setDraft({ ...draft, day: pick, dayKey: openDays().find((d) => d.label === pick)?.key }); return reply("part", "What time of day?"); }
      if (step === "part") { setPart(pick); return reply("hour", "Which time?"); }
      if (step === "hour") { setDraft({ ...draft, hour: HOURS.find((h) => clock(h) === pick) }); return draft.name ? reply("staff", `New request: ${draft.name}, ${draft.who!.toLowerCase()}, ${draft.service!.toLowerCase()}, ${draft.day}, ${pick}.`, undefined, "phone") : reply("name", "What name should we write?"); }
      if (step === "check" && pick === "Send request") {
        return reply("staff", `New request: ${draft.name}, ${draft.who!.toLowerCase()}, ${draft.service!.toLowerCase()}, ${when(draft)}.`, undefined, "phone");
      }
      if (step === "offer" && pick === "Yes, that works") return reply("done", confirmed());
      if (step === "offer") return reply("day", "Which day?");
      if (step === "check") { setDraft({}); return reply("menu", "No problem. How can we help?"); }
    }
    // Free typing works at any point.
    if (/book|appoint|\btime slot/.test(low)) return reply("who", "Who is it for?");
    if (/price|rate|cost|how much|kitna/.test(low)) return reply("menu", PRICES_TEXT);
    if (/hour|open|close|address|where|location|timing/.test(low)) return reply("menu", HOURS_TEXT, MAPS);
    if (/person|human|call|talk|staff/.test(low)) return reply("menu", "Of course. A person from the salon will answer you here. You can also call 80071 27171.");
    if (/^(hi|hello|hey|namaste|good )/.test(low)) return reply("menu", HELLO);
    reply(step === "done" ? "menu" : step, options().length && step !== "menu" && step !== "done" ? "Please choose one of these, or type “talk to a person”." : "I can help with a booking, prices, or our hours and address. Or type “talk to a person”.");
  }

  const list = typing ? [] : options();
  const salonSide = step === "staff" || step === "other";

  return (
    <div className="mx-auto flex h-[calc(100dvh-1.5rem)] max-w-xl flex-col bg-[#eee9df]">
      <header className="flex items-center gap-3 bg-[#087f68] px-4 py-3 text-white">
        <span className="vs-sign flex size-11 shrink-0 items-center justify-center rounded-full bg-[#b9c522] text-2xl text-[#171c1a]" aria-hidden="true">V</span>
        <div>
          <h1 className="text-xl leading-tight font-bold">Vinod &amp; Sons</h1>
          <p className="text-base leading-tight">Sample WhatsApp assistant. Nothing is sent.</p>
        </div>
      </header>

      <div ref={box} role="log" aria-live="polite" aria-label="Chat" tabIndex={0} className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto px-3 py-4">
        {log.map((m) =>
          m.from === "phone" ? (
            <div key={m.id} className="my-2 bg-[#171c1a] px-4 py-3 text-white">
              <p className="font-bold text-[#d3dd55]">On the salon&apos;s phone</p>
              <p className="text-lg">{m.text}</p>
            </div>
          ) : (
            <div key={m.id} className={`max-w-[85%] rounded-xl px-3 py-2 text-lg leading-snug whitespace-pre-line ${m.from === "me" ? "self-end bg-[#d5f0c8]" : "self-start bg-white"}`}>
              <span className="sr-only">{m.from === "me" ? "You: " : "Salon: "}</span>
              {m.text}
              {m.link && <a href={m.link} target="_blank" rel="noreferrer" className="mt-2 block font-semibold text-[#086b58] underline underline-offset-4">Open the map</a>}
            </div>
          ),
        )}
        {typing && <p className="self-start rounded-xl bg-white px-3 py-2 text-lg">typing…</p>}
        {list.length > 0 && (
          <div className={`mt-1 grid gap-2 ${list.length > 3 ? "grid-cols-2" : ""} ${salonSide ? "bg-[#171c1a] p-3" : "max-w-[85%]"}`}>
            {salonSide && <p className="text-white max-sm:col-span-full">{step === "staff" ? "You are the salon now. What do you answer?" : "Which time can you offer?"}</p>}
            {list.map((o) => (
              <button key={o} type="button" onClick={() => answer(o)} className={`min-h-12 rounded-xl px-4 py-2 text-lg font-semibold focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#087f68] ${salonSide ? "bg-[#b9c522] text-[#171c1a] hover:bg-white" : "border-2 border-[#087f68] bg-white text-[#086b58] hover:bg-[#dff2ec]"}`}>{o}</button>
            ))}
          </div>
        )}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          answer(text);
          if (!typing) setText("");
        }}
        className="flex gap-2 bg-white p-3"
      >
        <label className="min-w-0 flex-1">
          <span className="sr-only">Type a message</span>
          <input value={text} onChange={(e) => setText(e.target.value)} disabled={salonSide} maxLength={200} autoComplete="off" placeholder={salonSide ? "The salon is answering" : step === "name" ? "Type your name" : "Type a message"} className="h-12 w-full rounded-xl border-2 border-[#171c1a]/40 px-3 text-lg placeholder:text-[#171c1a]/70 focus:border-[#087f68] focus:outline-none disabled:bg-[#eee9df]" />
        </label>
        <button type="submit" disabled={salonSide} className="h-12 rounded-xl bg-[#087f68] px-5 text-lg font-bold text-white hover:bg-[#171c1a] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#171c1a] disabled:bg-[#5b6562]">Send</button>
      </form>
    </div>
  );
}
