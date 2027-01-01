"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import { DISHES, GROUPS, photo, rupees, type Dish } from "./data";

type Live = Dish & { soldOut: boolean };
type Shop = {
  dishes: Live[];
  cart: Record<string, number>;
  lines: { dish: Live; n: number }[];
  total: number;
  count: number;
  add: (id: string, by: number) => void;
  edit: (id: string, change: Partial<Live>) => void;
};

const Ctx = createContext<Shop | null>(null);
const useShop = () => useContext(Ctx)!;

export function ShopProvider({ children }: { children: React.ReactNode }) {
  const [dishes, setDishes] = useState<Live[]>(() => DISHES.map((d) => ({ ...d, soldOut: false })));
  const [cart, setCart] = useState<Record<string, number>>({});
  const lines = dishes.filter((d) => cart[d.id] && !d.soldOut).map((dish) => ({ dish, n: cart[dish.id] }));
  const value: Shop = {
    dishes,
    cart,
    lines,
    total: lines.reduce((s, l) => s + l.n * l.dish.price, 0),
    count: lines.reduce((s, l) => s + l.n, 0),
    add: (id, by) => setCart((c) => ({ ...c, [id]: Math.min(20, Math.max(0, (c[id] ?? 0) + by)) })),
    edit: (id, change) => setDishes((ds) => ds.map((d) => (d.id === id ? { ...d, ...change } : d))),
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

const solid = "inline-flex min-h-12 items-center justify-center bg-[var(--leaf)] px-6 py-2 text-lg font-semibold text-white hover:bg-[#143f24]";

function Stepper({ dish }: { dish: Live }) {
  const { cart, add } = useShop();
  const n = cart[dish.id] ?? 0;
  const plus = useRef<HTMLButtonElement>(null);
  if (dish.soldOut) return <span className="inline-flex min-h-11 items-center font-semibold text-[var(--kokum)]">Sold out today</span>;
  const small = "flex size-11 items-center justify-center bg-[var(--leaf)] text-2xl leading-none text-white hover:bg-[#143f24] disabled:opacity-50";
  return (
    <span className="inline-flex items-center">
      {n > 0 && (
        <>
          <button type="button" className={small} aria-label={`Remove one ${dish.name}`} onClick={() => { if (n === 1) plus.current?.focus(); add(dish.id, -1); }}>−</button>
          <span aria-live="polite" className="tnum min-w-11 text-center text-lg font-semibold">{n}<span className="sr-only"> {dish.name}</span></span>
        </>
      )}
      <button ref={plus} type="button" disabled={n >= 20} className={n ? small : "min-h-11 bg-[var(--leaf)] px-5 text-lg font-semibold text-white hover:bg-[#143f24]"} aria-label={`Add ${dish.name}`} onClick={() => add(dish.id, 1)}>
        {n ? "+" : "Add"}
      </button>
    </span>
  );
}

function Diet({ veg }: { veg: boolean }) {
  return (
    <svg viewBox="0 0 16 16" className={`mr-2 inline-block size-4 align-[-0.08em] ${veg ? "text-[#1b7a35]" : "text-[#8e2b16]"}`} role="img" aria-label={veg ? "Vegetarian" : "Non-vegetarian"}>
      <rect x="1" y="1" width="14" height="14" fill="#fff" stroke="currentColor" strokeWidth="1.8" />
      {veg ? <circle cx="8" cy="8" r="3.6" fill="currentColor" /> : <path d="M8 4l4.2 7.6H3.800z" fill="currentColor" />}
    </svg>
  );
}

export function Menu() {
  const { dishes } = useShop();
  const [veg, setVeg] = useState(false);
  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 className="tp-display text-6xl sm:text-8xl">Menu</h2>
        <label className="flex min-h-11 cursor-pointer items-center gap-3 text-lg font-medium">
          <input type="checkbox" checked={veg} onChange={(e) => setVeg(e.target.checked)} className="size-6 accent-[#1d5a34]" />
          Show vegetarian only
        </label>
      </div>
      {GROUPS.map((g) => {
        const list = dishes.filter((d) => d.group === g && (!veg || d.veg));
        if (!list.length) return null;
        const pictured = list.filter((d) => d.photo);
        const plain = list.filter((d) => !d.photo);
        return (
          <section key={g} aria-label={g} className="mt-14">
            <h3 className="tp-display text-4xl text-[var(--kokum)] sm:text-5xl">{g}</h3>
            {pictured.length > 0 && (
              <ul className={`mt-6 grid gap-x-8 gap-y-8 ${pictured.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3"}`}>
                {pictured.map((d) => (
                  <li key={d.id} className="grid grid-cols-[7.5rem_1fr] gap-4 sm:block">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img {...photo(d.photo!)} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 240px" loading="lazy" className={`aspect-square w-full object-cover sm:aspect-[4/3] ${d.soldOut ? "opacity-45 grayscale" : ""}`} />
                    <div className="sm:mt-4">
                      <div className="flex items-baseline justify-between gap-3">
                        <h4 className="text-xl leading-tight font-semibold"><Diet veg={d.veg} />{d.name}</h4>
                        <span className="tnum text-xl font-semibold">{rupees(d.price)}</span>
                      </div>
                      <p className="mt-1 mb-3 leading-snug">{d.text}</p>
                      <Stepper dish={d} />
                    </div>
                  </li>
                ))}
              </ul>
            )}
            {plain.length > 0 && (
              <ul className="mt-6 grid gap-x-12 gap-y-5 md:grid-cols-2">
                {plain.map((d) => (
                  <li key={d.id} className="flex items-center justify-between gap-4">
                    <div>
                      <h4 className="text-xl font-semibold"><Diet veg={d.veg} />{d.name} <span className="tnum ml-2">{rupees(d.price)}</span></h4>
                      <p className="leading-snug">{d.text}</p>
                    </div>
                    <span className="shrink-0"><Stepper dish={d} /></span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        );
      })}
    </>
  );
}

/** Shows the finished message. The restaurant is invented, so no phone number is attached. */
function Written({ text }: { text: string }) {
  const [copied, setCopied] = useState("");
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => box.current?.focus(), []);
  return (
    <div ref={box} tabIndex={-1} className="mt-6 outline-none">
      <p className="text-lg font-semibold">This is the WhatsApp message the restaurant gets:</p>
      <p className="mt-3 max-w-md rounded-lg rounded-tr-none bg-[#d9fdd3] p-4 text-[1.0625rem] leading-snug whitespace-pre-line text-[#111b21]">{text}</p>
      <div className="mt-4 flex flex-wrap items-center gap-4">
        <a className={solid} href={`https://wa.me/?text=${encodeURIComponent(text)}`} target="_blank" rel="noreferrer">Try it in WhatsApp</a>
        <button
          type="button"
          className="min-h-12 text-lg underline underline-offset-4"
          onClick={() => navigator.clipboard.writeText(text).then(() => setCopied("Copied."), () => setCopied("Could not copy. Select the text above."))}
        >
          Copy message
        </button>
        <span role="status">{copied}</span>
      </div>
      <p className="mt-3 max-w-md">Nothing has been sent. In this sample you choose who receives it. On a real site it opens a chat with the restaurant.</p>
    </div>
  );
}

const tile = "flex min-h-12 cursor-pointer items-center justify-center border-2 border-[#3a0b1e66] bg-white px-3 text-lg text-[var(--ink)] has-checked:border-[var(--kokum)] has-checked:bg-[var(--kokum)] has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-[#1d5a34]";
const wrong = "mt-2 font-semibold text-[#a10f2b]";

export function Order() {
  const { lines, total, add } = useShop();
  const [how, setHow] = useState<"Collect" | "Deliver">("Collect");
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [error, setError] = useState<"" | "name" | "address">("");
  const [done, setDone] = useState("");
  const nameRef = useRef<HTMLInputElement>(null);
  const addressRef = useRef<HTMLTextAreaElement>(null);

  const text = [
    `Hi Tirphal, I'm ${name.trim()}. I'd like to order:`,
    ...lines.map((l) => `${l.n} x ${l.dish.name}, ${rupees(l.n * l.dish.price)}`),
    `Total: ${rupees(total)}`,
    how === "Collect" ? "I'll collect it. When will it be ready?" : `Please deliver to: ${address.trim()}`,
  ].join("\n");
  // A change to the order or the form hides the old message.
  const fresh = done === text;

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (name.trim().length < 2) { setError("name"); nameRef.current?.focus(); return; }
    if (how === "Deliver" && address.trim().length < 6) { setError("address"); addressRef.current?.focus(); return; }
    setError("");
    setDone(text);
  }

  return (
    <div className="grid gap-12 md:grid-cols-2 md:gap-16">
      <div>
        <h2 className="tp-display text-5xl sm:text-7xl">Your order</h2>
        {lines.length === 0 ? (
          <div className="mt-6 text-lg">
            <p>Nothing here yet. Add a dish from the menu and it will show up with the total.</p>
            <button type="button" className={`${solid} mt-5`} onClick={() => add("fish-thali", 1)}>Add a fish thali</button>
          </div>
        ) : (
          <>
            <ul className="mt-6 grid gap-4">
              {lines.map(({ dish, n }) => (
                <li key={dish.id} className="grid grid-cols-[1fr_auto_4.5rem] items-center gap-3 text-lg">
                  <span className="font-semibold">{dish.name}</span>
                  <Stepper dish={dish} />
                  <span className="tnum text-right">{rupees(n * dish.price)}</span>
                </li>
              ))}
            </ul>
            <p className="tp-display mt-6 flex justify-between text-4xl"><span>Total</span><span>{rupees(total)}</span></p>
          </>
        )}
      </div>
      {lines.length > 0 && (
        <form noValidate onSubmit={submit} className="grid content-start gap-5">
          <fieldset>
            <legend className="text-lg font-semibold">How do you want it?</legend>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {(["Collect", "Deliver"] as const).map((h) => (
                <label key={h} className={tile}>
                  <input type="radio" name="how" className="sr-only" checked={how === h} onChange={() => { setHow(h); setError(""); }} />
                  {h === "Collect" ? "I'll collect it" : "Deliver it"}
                </label>
              ))}
            </div>
          </fieldset>
          <label className="block text-lg font-semibold">
            Your name
            <input ref={nameRef} className="tp-field mt-2 font-normal" autoComplete="given-name" value={name} onChange={(e) => setName(e.target.value)} aria-invalid={error === "name"} aria-describedby="order-error" />
          </label>
          {how === "Deliver" && (
            <label className="block text-lg font-semibold">
              Address
              <textarea ref={addressRef} rows={2} className="tp-field mt-2 font-normal" autoComplete="street-address" value={address} onChange={(e) => setAddress(e.target.value)} aria-invalid={error === "address"} aria-describedby="order-error" />
            </label>
          )}
          <p id="order-error" role="alert" className={error ? wrong : "hidden"}>{error === "name" ? "Please enter your name." : "Please enter the delivery address."}</p>
          <div>
            <button type="submit" className={solid}>Write my WhatsApp order</button>
            {fresh && <Written text={done} />}
          </div>
        </form>
      )}
    </div>
  );
}

const SLOTS = ["12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM", "2:00 PM", "7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM", "9:00 PM", "9:30 PM"];
const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

export function TableBooking() {
  const [today, setToday] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("8:00 PM");
  const [people, setPeople] = useState(4);
  const [name, setName] = useState("");
  const [error, setError] = useState<"" | "name" | "date">("");
  const [done, setDone] = useState("");
  const nameRef = useRef<HTMLInputElement>(null);
  const dateRef = useRef<HTMLInputElement>(null);

  // Set after loading, because the visitor's date can differ from the server's.
  useEffect(() => {
    const now = new Date();
    setToday(iso(now));
    now.setDate(now.getDate() + 1);
    setDate(iso(now));
  }, []);

  const day = date ? new Date(`${date}T12:00`).toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" }) : "";
  const text = `Hi Tirphal, I'm ${name.trim()}. Can I book a table for ${people} on ${day} at ${time}?`;

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!date || date < today) { setError("date"); dateRef.current?.focus(); return; }
    if (name.trim().length < 2) { setError("name"); nameRef.current?.focus(); return; }
    setError("");
    setDone(text);
  }

  const step = "flex size-12 items-center justify-center bg-[var(--ink)] text-2xl text-white disabled:opacity-40";
  return (
    <form noValidate onSubmit={submit} className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-lg font-semibold">
          Day
          <input ref={dateRef} type="date" min={today} value={date} onChange={(e) => setDate(e.target.value)} className="tp-field mt-2 font-normal" aria-invalid={error === "date"} aria-describedby="table-error" />
        </label>
        <label className="block text-lg font-semibold">
          Time
          <select value={time} onChange={(e) => setTime(e.target.value)} className="tp-field mt-2 font-normal">
            {SLOTS.map((s) => <option key={s}>{s}</option>)}
          </select>
        </label>
      </div>
      <div role="group" aria-label="How many people">
        <p className="text-lg font-semibold">How many people?</p>
        <div className="mt-2 flex items-center">
          <button type="button" aria-label="One person fewer" className={step} disabled={people <= 1} onClick={() => setPeople((p) => p - 1)}>−</button>
          <span aria-live="polite" className="tp-display tnum w-16 text-center text-4xl">{people}</span>
          <button type="button" aria-label="One person more" className={step} disabled={people >= 20} onClick={() => setPeople((p) => p + 1)}>+</button>
        </div>
      </div>
      <label className="block text-lg font-semibold">
        Your name
        <input ref={nameRef} className="tp-field mt-2 font-normal" autoComplete="given-name" value={name} onChange={(e) => setName(e.target.value)} aria-invalid={error === "name"} aria-describedby="table-error" />
      </label>
      <p id="table-error" role="alert" className={error ? wrong : "hidden"}>{error === "name" ? "Please enter your name." : "Please choose today or a later day."}</p>
      <div>
        <button type="submit" className={solid}>Write my booking message</button>
        {done === text && <Written text={done} />}
      </div>
    </form>
  );
}

export function OwnerDesk() {
  const { dishes, edit } = useShop();
  const [id, setId] = useState("pomfret");
  const [draft, setDraft] = useState("480");
  const dish = dishes.find((d) => d.id === id)!;
  const n = Number(draft);
  const ok = Number.isInteger(n) && n >= 1 && n <= 9999;
  return (
    <div className="grid gap-8 bg-white p-5 text-[var(--ink)] sm:p-8 lg:grid-cols-[1.1fr_1fr]">
      <div className="grid content-start gap-5">
        <label className="block text-lg font-semibold">
          Dish
          <select value={id} className="tp-field mt-2 font-normal" onChange={(e) => { setId(e.target.value); setDraft(String(dishes.find((d) => d.id === e.target.value)!.price)); }}>
            {dishes.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
          </select>
        </label>
        <label className="block text-lg font-semibold">
          Today&apos;s price in rupees
          <input inputMode="numeric" value={draft} className="tp-field mt-2 font-normal" aria-invalid={!ok} aria-describedby="price-error"
            onChange={(e) => { setDraft(e.target.value); const v = Number(e.target.value); if (Number.isInteger(v) && v >= 1 && v <= 9999) edit(id, { price: v }); }} />
        </label>
        <p id="price-error" role="alert" className={ok ? "hidden" : wrong}>Enter a whole number from 1 to 9999.</p>
        <label className="flex min-h-11 cursor-pointer items-center gap-3 text-lg font-semibold">
          <input type="checkbox" checked={dish.soldOut} onChange={(e) => edit(id, { soldOut: e.target.checked })} className="size-6 accent-[#9b1747]" />
          Sold out today
        </label>
      </div>
      <div className="bg-[var(--pale)] p-5">
        <p>Your customers now see:</p>
        {dish.photo && (
          // eslint-disable-next-line @next/next/no-img-element
          <img {...photo(dish.photo)} sizes="360px" loading="lazy" className={`mt-3 aspect-[16/9] w-full object-cover ${dish.soldOut ? "opacity-45 grayscale" : ""}`} />
        )}
        <p className="mt-3 flex items-baseline justify-between gap-3 text-2xl font-semibold"><span>{dish.name}</span><span className="tnum">{rupees(dish.price)}</span></p>
        <p role="status" className={dish.soldOut ? "text-lg font-semibold text-[var(--kokum)]" : "text-lg"}>{dish.soldOut ? "Sold out today" : "Can be ordered"}</p>
      </div>
    </div>
  );
}

export function OrderBar() {
  const { count, total } = useShop();
  const [atOrder, setAtOrder] = useState(false);
  useEffect(() => {
    const el = document.getElementById("order");
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setAtOrder(e.isIntersecting), { rootMargin: "0px 0px -25% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  if (!count || atOrder) return null;
  return (
    <div className="tp-bar fixed inset-x-0 bottom-0 z-40 border-t-4 border-[var(--pink)] bg-[var(--ink)] text-white">
      <div className="tp-dark mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <p className="tnum text-lg"><span className="font-semibold">{rupees(total)}</span> for {count} {count === 1 ? "item" : "items"}</p>
        <a href="#order" className="inline-flex min-h-12 items-center bg-[var(--pink)] px-6 text-lg font-semibold text-[var(--ink)] hover:bg-white">See your order</a>
      </div>
    </div>
  );
}
