"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  addCustomer, addVisit, away, cleanPhone, giveOffer, lastVisit, markMessaged, offerText, ready, sampleShop, showDay, showPhone, today,
  type Customer, type Rule, type Shop,
} from "@/lib/coupons";
import { photo } from "../photos";
import { PlainScissors } from "../Scissors";

const KEY = "vs-coupons-1";
const TABS = [["counter", "Counter"], ["back", "Bring back"], ["rule", "Your offer"], ["card", "Customer"]] as const;
type Tab = (typeof TABS)[number][0];

const button = "min-h-14 w-full bg-[#087f68] px-5 py-3 text-xl font-bold text-white hover:bg-[#065f4e] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#171c1a]";
const plain = "min-h-12 w-full border-2 border-[#171c1a] bg-white px-5 py-2 text-lg font-semibold hover:bg-[#eef3d0] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#087f68]";
const field = "mt-2 block h-14 w-full border-2 border-[#171c1a]/50 bg-white px-4 text-2xl focus:border-[#087f68] focus:outline-none";

function load(day: number): Shop {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? "null");
    if (saved?.rule && Array.isArray(saved.customers)) return saved;
  } catch {}
  return sampleShop(day);
}

/** If the owner lowers the number of visits, a nearly full card waits for one more visit. */
const onCard = (c: Customer, rule: Rule) => Math.min(c.visits, rule.visits - 1);

/** The card: every visit moves the scissors along the dotted line. A full card is cut off as a coupon. */
function Card({ c, rule, day }: { c: Customer; rule: Rule; day: number }) {
  const coupon = ready(c, day)[0];
  const done = onCard(c, rule);
  const left = rule.visits - done;
  const at = coupon ? 1 : done / rule.visits;
  return (
    <div className="vs-coupon" data-cut={coupon ? "" : undefined}>
      <div className="bg-[#b9c522] px-5 pt-5 pb-3">
        <p className="vs-sign text-4xl">Vinod &amp; Sons</p>
        <p className="mt-3 text-2xl font-bold">{c.name}</p>
        <p className="text-lg">{coupon ? "Your coupon is ready" : `${done} of ${rule.visits} visits. ${left} more for your coupon.`}</p>
      </div>
      <div className="vs-cutline" aria-hidden="true">
        <span className="vs-cut" style={{ width: `${at * 100}%` }} />
        <span className="vs-snips" style={{ left: `calc((100% - 3.25rem) * ${at})` }}><PlainScissors className="size-13 rotate-90" /></span>
      </div>
      <div className="vs-stub px-5 pt-3 pb-5">
        <p className="vs-h text-6xl">₹{coupon?.amount ?? rule.amount} off</p>
        {coupon ? (
          <p className="mt-2 text-lg">Code <strong className="text-2xl tracking-wide">{coupon.code}</strong><br />Use it by {showDay(coupon.until)}</p>
        ) : (
          <p className="mt-2 text-lg">your next visit, when the line is cut</p>
        )}
      </div>
    </div>
  );
}

export function Coupons() {
  const [day, setDay] = useState(0);
  const [shop, setShop] = useState<Shop | null>(null);
  const [before, setBefore] = useState<Shop | null>(null);
  const [tab, setTab] = useState<Tab>("counter");
  const [phone, setPhone] = useState("9000000001");
  const [open, setOpen] = useState(false);
  const [typed, setTyped] = useState("");
  const [name, setName] = useState("");
  const [offers, setOffers] = useState(false);
  const [error, setError] = useState<"" | "phone" | "name">("");
  const [note, setNote] = useState("");
  const [writing, setWriting] = useState("");
  const phoneRef = useRef<HTMLInputElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const headRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const d = today();
    setDay(d);
    setShop(load(d));
  }, []);
  useEffect(() => {
    try {
      if (shop) localStorage.setItem(KEY, JSON.stringify(shop));
    } catch {}
  }, [shop]);
  useEffect(() => {
    if (open) headRef.current?.focus();
  }, [open, phone]);

  if (!shop) return <p className="px-5 py-20 text-center text-xl">Opening the sample…</p>;

  const customer = shop.customers.find((c) => c.phone === phone);
  const shown = customer ?? shop.customers[0];
  const coupon = customer && ready(customer, day)[0];
  const cameToday = customer ? lastVisit(customer) === day : false;
  const missing = away(shop, day);
  const refused = shop.customers.filter((c) => !c.offers).length;

  function find(p: string) {
    setPhone(p);
    setOpen(true);
    setNote("");
    setBefore(null);
    setName("");
    setOffers(false);
    setError("");
  }
  function submitPhone(e: React.FormEvent) {
    e.preventDefault();
    const p = cleanPhone(typed);
    if (p) return find(p);
    setError("phone");
    phoneRef.current?.focus();
  }
  function submitName(e: React.FormEvent) {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError("name");
      nameRef.current?.focus();
      return;
    }
    setBefore(shop);
    setShop(addVisit(addCustomer(shop!, phone, name.trim().slice(0, 40), offers), phone, day));
    setNote(`${name.trim()} is added, with today's visit.`);
    setError("");
  }
  function visit(code?: string) {
    const next = addVisit(shop!, phone, day, code);
    const c = next.customers.find((x) => x.phone === phone)!;
    const earned = c.coupons.length > customer!.coupons.length;
    setBefore(shop);
    setShop(next);
    setNote(`${code ? `Take ₹${coupon!.amount} off the bill. ` : ""}Visit added.${earned ? ` ${c.name} has earned ₹${shop!.rule.amount} off the next visit.` : ""}`);
  }
  function undo() {
    setShop(before);
    setBefore(null);
    setNote("Undone.");
  }
  function another() {
    setOpen(false);
    setTyped("");
    setNote("");
    setBefore(null);
    setTimeout(() => phoneRef.current?.focus(), 0);
  }
  function write(c: Customer) {
    setShop(giveOffer(shop!, c.phone, day));
    setPhone(c.phone);
    setWriting(c.phone);
  }
  const setRule = (r: Partial<Rule>) => setShop({ ...shop, rule: { ...shop.rule, ...r } });

  const choices = (label: string, key: keyof Rule, values: number[], show: (n: number) => string) => (
    <fieldset>
      <legend className="text-xl font-bold">{label}</legend>
      <div className="mt-2 grid grid-cols-4 gap-2">
        {values.map((v) => (
          <label key={v} className="flex min-h-13 cursor-pointer items-center justify-center border-2 border-[#171c1a]/40 bg-white text-lg font-semibold has-checked:border-[#087f68] has-checked:bg-[#087f68] has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-[#171c1a]">
            <input type="radio" name={key} className="sr-only" checked={shop.rule[key] === v} onChange={() => setRule({ [key]: v })} />
            {show(v)}
          </label>
        ))}
      </div>
    </fieldset>
  );

  return (
    <div className="mx-auto grid max-w-6xl lg:grid-cols-[1.15fr_1fr] lg:gap-14 lg:px-8 lg:py-10">
      <div className="flex min-h-[calc(100dvh-1.5rem)] flex-col bg-white lg:min-h-[46rem] lg:border-2 lg:border-[#171c1a]">
        <nav aria-label="Coupon system" className="sticky top-6 z-20 grid grid-cols-4 bg-[#171c1a] text-white lg:static lg:grid-cols-3">
          {TABS.map(([id, label]) => (
            <button key={id} type="button" aria-current={tab === id ? "page" : undefined} onClick={() => { setTab(id); setWriting(""); }} className={`min-h-14 px-1 text-[1.05rem] font-semibold focus-visible:outline-3 focus-visible:-outline-offset-4 focus-visible:outline-white sm:text-lg ${id === "card" ? "lg:hidden" : ""} ${tab === id ? "bg-[#087f68]" : "hover:bg-[#333a37]"}`}>{label}</button>
          ))}
        </nav>

        <div className="flex-1 px-5 py-7 sm:px-8">
          {tab === "counter" && !open && (
            <>
              <h1 className="vs-h text-5xl">Who is at the counter?</h1>
              <form onSubmit={submitPhone} noValidate className="mt-6">
                <label htmlFor="c-phone" className="text-xl font-bold">Mobile number</label>
                <input id="c-phone" ref={phoneRef} type="tel" inputMode="numeric" autoComplete="off" maxLength={16} value={typed} onChange={(e) => { setTyped(e.target.value); setError(""); }} aria-invalid={error === "phone"} aria-describedby={error === "phone" ? "c-phone-error" : undefined} className={field} />
                {error === "phone" && <p id="c-phone-error" role="alert" className="mt-2 text-[#a92f06]">Enter a 10-digit mobile number.</p>}
                <button type="submit" className={`${button} mt-4`}>Find or add customer</button>
              </form>
              <h2 className="mt-9 text-xl font-bold">Or try a sample customer</h2>
              <ul className="mt-2 divide-y-2 divide-[#171c1a]/15 border-y-2 border-[#171c1a]/15">
                {shop.customers.slice(0, 2).map((c) => (
                  <li key={c.phone}>
                    <button type="button" onClick={() => find(c.phone)} className="flex min-h-16 w-full items-center justify-between gap-4 py-2 text-left hover:bg-[#eef3d0] focus-visible:outline-3 focus-visible:outline-[#087f68]">
                      <span className="text-xl font-bold">{c.name}</span>
                      <span className="text-right text-lg">{ready(c, day).length ? "Has a coupon" : `${onCard(c, shop.rule)} of ${shop.rule.visits} visits`}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </>
          )}

          {tab === "counter" && open && !customer && (
            <form onSubmit={submitName} noValidate>
              <h1 ref={headRef} tabIndex={-1} className="vs-h text-5xl focus:outline-none">New customer</h1>
              <p className="mt-2 text-xl">{showPhone(phone)}</p>
              <label htmlFor="c-name" className="mt-6 block text-xl font-bold">Name</label>
              <input id="c-name" ref={nameRef} autoComplete="off" maxLength={40} value={name} onChange={(e) => { setName(e.target.value); setError(""); }} aria-invalid={error === "name"} aria-describedby={error === "name" ? "c-name-error" : undefined} className={field} />
              {error === "name" && <p id="c-name-error" role="alert" className="mt-2 text-[#a92f06]">Enter the customer&apos;s name.</p>}
              <label className="mt-5 flex cursor-pointer items-start gap-3 text-lg">
                <input type="checkbox" checked={offers} onChange={(e) => setOffers(e.target.checked)} className="mt-1 size-6 shrink-0 accent-[#087f68]" />
                The customer said yes to offers on WhatsApp
              </label>
              <button type="submit" className={`${button} mt-6`}>Save and add today&apos;s visit</button>
              <button type="button" onClick={another} className={`${plain} mt-3`}>Back</button>
            </form>
          )}

          {tab === "counter" && open && customer && (
            <>
              <h1 ref={headRef} tabIndex={-1} className="vs-h text-5xl focus:outline-none">{customer.name}</h1>
              <p className="mt-2 text-xl">{showPhone(customer.phone)}{customer.days.length > 0 && !cameToday && `, last here ${showDay(lastVisit(customer))}`}</p>
              <p role="status" className="mt-5 bg-[#dff2ec] px-4 py-3 text-xl font-semibold empty:hidden">{note}</p>
              <div className="mt-5 lg:hidden"><Card c={customer} rule={shop.rule} day={day} /></div>
              <div className="mt-5 grid gap-3">
                {!cameToday && coupon && <button type="button" onClick={() => visit(coupon.code)} className={button}>Add visit and use ₹{coupon.amount} coupon</button>}
                {!cameToday && <button type="button" onClick={() => visit()} className={coupon ? plain : button}>{coupon ? "Add visit, keep the coupon" : "Add today's visit"}</button>}
                {cameToday && !note && <p className="text-xl">Today&apos;s visit is already added.</p>}
                {before && <button type="button" onClick={undo} className={plain}>Undo</button>}
                <button type="button" onClick={another} className={cameToday ? button : plain}>Next customer</button>
              </div>
            </>
          )}

          {tab === "back" && (
            <>
              <h1 className="vs-h text-5xl">{missing.length ? `${missing.length} ${missing.length === 1 ? "customer has" : "customers have"} stopped coming` : "Everyone has been in lately"}</h1>
              <p className="mt-3 text-xl">Not seen for {shop.rule.away} days or more.</p>
              <ul className="mt-6 divide-y-2 divide-[#171c1a]/15 border-y-2 border-[#171c1a]/15">
                {missing.map((c) => (
                  <li key={c.phone} className="py-4">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-2xl font-bold">{c.name}</p>
                        <p className="text-lg">{day - lastVisit(c)} days ago{c.messaged ? `, message opened ${c.messaged === day ? "today" : showDay(c.messaged)}` : ""}</p>
                      </div>
                      {writing !== c.phone && <button type="button" onClick={() => write(c)} aria-label={`Write an offer to ${c.name}`} className="min-h-12 shrink-0 bg-[#087f68] px-4 text-lg font-bold text-white hover:bg-[#065f4e] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#171c1a]">Write offer</button>}
                    </div>
                    {writing === c.phone && ready(c, day).length > 0 && (
                      <div className="mt-4">
                        <p className="bg-[#dff2d8] p-4 text-lg whitespace-pre-line">{offerText(c, day)}</p>
                        <a href={`https://wa.me/?text=${encodeURIComponent(offerText(c, day))}`} target="_blank" rel="noreferrer" onClick={() => setShop(markMessaged(shop, c.phone, day))} className={`${button} mt-3 flex items-center justify-center text-center`}>Open in WhatsApp</a>
                        <p className="mt-2 text-base">In this sample you choose the chat. In the finished system it opens {c.name}&apos;s chat, and your staff press send.</p>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
              {refused > 0 && <p className="mt-4 text-lg">{refused} {refused === 1 ? "customer has" : "customers have"} not agreed to offers and {refused === 1 ? "is" : "are"} never listed here.</p>}
            </>
          )}

          {tab === "rule" && (
            <>
              <h1 className="vs-h text-5xl">{shop.rule.visits} visits give ₹{shop.rule.amount} off</h1>
              <p className="mt-3 text-xl">You decide. Coupons already given do not change.</p>
              <div className="mt-7 grid gap-7">
                {choices("Visits needed", "visits", [3, 5, 8, 10], String)}
                {choices("Money off", "amount", [50, 100, 150, 200], (n) => `₹${n}`)}
                {choices("Coupon can be used for", "lasts", [15, 30, 60, 90], (n) => `${n} days`)}
                {choices("List a customer as missing after", "away", [30, 45, 60, 90], (n) => `${n} days`)}
              </div>
              <button type="button" onClick={() => { setShop(sampleShop(day)); setPhone("9000000001"); setOpen(false); setBefore(null); setNote(""); }} className={`${plain} mt-9`}>Start the sample again</button>
            </>
          )}

          {tab === "card" && <div className="lg:hidden"><CustomerView c={shown} rule={shop.rule} day={day} /></div>}
        </div>
      </div>

      <aside aria-label="On the customer's phone" className="hidden lg:block">
        <CustomerView c={shown} rule={shop.rule} day={day} />
      </aside>
    </div>
  );
}

function CustomerView({ c, rule, day }: { c: Customer; rule: Rule; day: number }) {
  return (
    <>
      <h2 className="vs-h text-4xl">What {c.name} sees</h2>
      <p className="mt-2 mb-5 text-xl">It opens from a link. No app to install.</p>
      <Card c={c} rule={rule} day={day} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img {...photo("comb")} sizes="(min-width: 1024px) 480px, 100vw" className="mt-6 h-52 w-full object-cover" />
      <p className="mt-4 text-lg">Haircut, hair wash, blow-dry, hair spa, keratin and smoothening.<br />9 AM to 10 PM, closed on Monday.</p>
      <Link href="/vinod-and-sons/whatsapp" className={`${plain} mt-4 flex items-center justify-center`}>Book a time on WhatsApp</Link>
    </>
  );
}
