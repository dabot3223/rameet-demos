"use client";

import { useEffect, useMemo, useState } from "react";

interface Service {
  id: string;
  name: string;
  minutes: number;
  price: number;
}

interface Booking {
  id: string;
  serviceId: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  name: string;
  phone: string;
  createdAt: number;
}

const SERVICES: Service[] = [
  { id: "cut", name: "Haircut & styling", minutes: 45, price: 600 },
  { id: "facial", name: "Glow facial", minutes: 60, price: 1200 },
  { id: "mani", name: "Manicure", minutes: 30, price: 450 },
  { id: "spa", name: "Head massage", minutes: 30, price: 500 },
];

const SLOTS = ["10:00", "10:30", "11:00", "11:30", "12:00", "12:30", "14:00", "14:30", "15:00", "15:30", "16:00", "16:30", "17:00", "17:30", "18:00", "18:30"];
const KEY = "glowstudio-demo-bookings-v1";
const CLOSED_DAY = 2; // Tuesday

// Local calendar date (not UTC), so early-morning IST still shows the right day.
function localIso(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function isoDay(offset: number) {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return localIso(d);
}

function firstOpenDay() {
  for (let i = 0; i < 7; i++) {
    const d = new Date();
    d.setDate(d.getDate() + i);
    if (d.getDay() !== CLOSED_DAY) return localIso(d);
  }
  return isoDay(0);
}

function sampleBookings(): Booking[] {
  // A few existing bookings so some slots show as taken.
  const picks: [number, string, string][] = [[0, "11:00", "cut"], [0, "15:00", "facial"], [1, "10:30", "mani"], [1, "16:00", "cut"], [2, "12:00", "spa"], [3, "14:30", "facial"], [4, "17:00", "cut"]];
  return picks.map(([day, time, serviceId], i) => ({
    id: `s${i}`,
    serviceId,
    date: isoDay(day),
    time,
    name: ["Asha", "Neil", "Maria", "Tejas", "Fatima", "Joel", "Kriti"][i],
    phone: "98XXXXXX12",
    createdAt: 0,
  }));
}

const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export function BookingApp() {
  const [bookings, setBookings] = useState<Booking[] | null>(null);
  const [view, setView] = useState<"customer" | "owner">("customer");
  const [serviceId, setServiceId] = useState(SERVICES[0].id);
  const [date, setDate] = useState(firstOpenDay);
  const [time, setTime] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [confirmed, setConfirmed] = useState<Booking | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(KEY);
      setBookings(saved ? JSON.parse(saved) : sampleBookings());
    } catch {
      setBookings(sampleBookings());
    }
  }, []);

  useEffect(() => {
    if (bookings) localStorage.setItem(KEY, JSON.stringify(bookings));
  }, [bookings]);

  const days = useMemo(
    () =>
      Array.from({ length: 7 }, (_, i) => {
        const d = new Date();
        d.setDate(d.getDate() + i);
        return { iso: localIso(d), day: d.toLocaleDateString("en-IN", { weekday: "short" }), num: d.getDate(), closed: d.getDay() === CLOSED_DAY };
      }),
    []
  );

  const taken = useMemo(() => new Set((bookings ?? []).filter((b) => b.date === date).map((b) => b.time)), [bookings, date]);

  function isPast(slot: string) {
    if (date !== isoDay(0)) return false;
    const [h, m] = slot.split(":").map(Number);
    const now = new Date();
    return h * 60 + m <= now.getHours() * 60 + now.getMinutes();
  }

  function book(e: React.FormEvent) {
    e.preventDefault();
    if (!time) return setError("Pick a time slot.");
    if (name.trim().length < 2) return setError("Enter your name.");
    if (!/^[0-9+\s-]{10,15}$/.test(phone.trim())) return setError("Enter a valid phone number.");
    if (taken.has(time)) return setError("Sorry, that slot was just taken. Pick another.");
    const b: Booking = { id: `b${Date.now()}`, serviceId, date, time, name: name.trim(), phone: phone.trim(), createdAt: Date.now() };
    setBookings((bs) => [...bs!, b]);
    setConfirmed(b);
    setTime(null);
    setName("");
    setPhone("");
  }

  function cancel(id: string) {
    setBookings((bs) => bs!.filter((b) => b.id !== id));
  }

  if (!bookings) return <div className="p-10 text-slate-400">Loading…</div>;
  const service = SERVICES.find((s) => s.id === serviceId)!;
  const dayClosed = days.find((d) => d.iso === date)?.closed;

  const upcoming = [...bookings]
    .filter((b) => b.date >= isoDay(0))
    .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
  const revenue = upcoming.reduce((s, b) => s + (SERVICES.find((x) => x.id === b.serviceId)?.price ?? 0), 0);

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
        <div>
          <h1 className="text-2xl font-semibold">✨ Glow Studio</h1>
          <p className="text-sm text-slate-500">Salon appointments · open 10 AM – 7 PM · closed Tuesdays</p>
        </div>
        <div className="inline-flex rounded-full bg-violet-100 p-1 text-sm" role="tablist">
          {(["customer", "owner"] as const).map((v) => (
            <button
              key={v}
              role="tab"
              aria-selected={view === v}
              onClick={() => setView(v)}
              className={`px-4 py-1.5 rounded-full ${view === v ? "bg-white shadow text-violet-700 font-medium" : "text-slate-600"}`}
            >
              {v === "customer" ? "Book (customer)" : `Owner view (${upcoming.length})`}
            </button>
          ))}
        </div>
      </div>

      {view === "customer" && (
        <div className="grid gap-6 lg:grid-cols-3">
          <form onSubmit={book} className="lg:col-span-2 space-y-6 min-w-0" noValidate>
            <section>
              <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-3">1 · Service</h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {SERVICES.map((s) => (
                  <button
                    type="button"
                    key={s.id}
                    onClick={() => setServiceId(s.id)}
                    className={`text-left rounded-xl border p-4 transition ${serviceId === s.id ? "border-violet-500 bg-violet-50 ring-2 ring-violet-200" : "border-slate-200 bg-white hover:border-violet-300"}`}
                  >
                    <p className="font-medium">{s.name}</p>
                    <p className="text-sm text-slate-500">{s.minutes} min · {rupees(s.price)}</p>
                  </button>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-3">2 · Day</h2>
              <div className="flex gap-2 overflow-x-auto pb-1">
                {days.map((d) => (
                  <button
                    type="button"
                    key={d.iso}
                    disabled={d.closed}
                    onClick={() => { setDate(d.iso); setTime(null); setError(""); }}
                    className={`shrink-0 w-16 rounded-xl border py-2 text-center ${d.closed ? "opacity-40 cursor-not-allowed border-slate-200" : date === d.iso ? "border-violet-500 bg-violet-600 text-white" : "border-slate-200 bg-white hover:border-violet-300"}`}
                  >
                    <span className="block text-xs">{d.day}</span>
                    <span className="block text-lg font-semibold">{d.num}</span>
                    {d.closed && <span className="block text-[10px]">closed</span>}
                  </button>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-3">3 · Time</h2>
              {dayClosed ? (
                <p className="text-sm text-slate-500">We&apos;re closed on this day.</p>
              ) : (
                <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                  {SLOTS.map((s) => {
                    const off = taken.has(s) || isPast(s);
                    return (
                      <button
                        type="button"
                        key={s}
                        disabled={off}
                        onClick={() => { setTime(s); setError(""); }}
                        className={`rounded-lg border py-2 text-sm ${off ? "line-through text-slate-300 border-slate-100 cursor-not-allowed" : time === s ? "bg-violet-600 text-white border-violet-600" : "bg-white border-slate-200 hover:border-violet-400"}`}
                        aria-label={off ? `${s} unavailable` : `Book ${s}`}
                      >
                        {s}
                      </button>
                    );
                  })}
                </div>
              )}
            </section>

            <section className="grid gap-3 sm:grid-cols-2">
              <label className="text-sm">Your name
                <input value={name} onChange={(e) => { setName(e.target.value); setError(""); }} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-violet-400" />
              </label>
              <label className="text-sm">Phone
                <input value={phone} onChange={(e) => { setPhone(e.target.value); setError(""); }} placeholder="98XXXXXXXX" className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-violet-400" />
              </label>
            </section>
            {error && <p className="text-sm text-rose-600" role="alert">{error}</p>}
          </form>

          <aside className="rounded-2xl bg-white border border-slate-200 p-5 h-fit lg:sticky lg:top-6 shadow-sm">
            <h2 className="font-semibold mb-4">Your booking</h2>
            <dl className="text-sm space-y-2 mb-5">
              <div className="flex justify-between"><dt className="text-slate-500">Service</dt><dd>{service.name}</dd></div>
              <div className="flex justify-between"><dt className="text-slate-500">Day</dt><dd>{new Date(date + "T00:00").toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" })}</dd></div>
              <div className="flex justify-between"><dt className="text-slate-500">Time</dt><dd>{time ?? "—"}</dd></div>
              <div className="flex justify-between border-t pt-2 font-semibold"><dt>Total</dt><dd>{rupees(service.price)}</dd></div>
            </dl>
            <button onClick={book} className="w-full py-3 rounded-full bg-violet-600 hover:bg-violet-700 text-white font-semibold disabled:opacity-50" disabled={!!dayClosed}>
              Confirm booking
            </button>
            <p className="text-xs text-slate-400 mt-3">Pay at the studio. Free cancellation up to 2 hours before.</p>
          </aside>
        </div>
      )}

      {view === "owner" && (
        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-3">
            <Stat label="Upcoming bookings" value={String(upcoming.length)} />
            <Stat label="Today" value={String(upcoming.filter((b) => b.date === isoDay(0)).length)} />
            <Stat label="Expected revenue" value={rupees(revenue)} />
          </div>
          <div className="rounded-2xl bg-white border border-slate-200 overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-slate-500 text-left">
                <tr>
                  <th className="px-4 py-3 font-medium">When</th>
                  <th className="px-4 py-3 font-medium">Customer</th>
                  <th className="px-4 py-3 font-medium">Service</th>
                  <th className="px-4 py-3 font-medium text-right">Action</th>
                </tr>
              </thead>
              <tbody>
                {upcoming.map((b) => {
                  const s = SERVICES.find((x) => x.id === b.serviceId);
                  return (
                    <tr key={b.id} className={`border-t border-slate-100 ${b.createdAt ? "bg-violet-50/60" : ""}`}>
                      <td className="px-4 py-3 whitespace-nowrap">
                        {new Date(b.date + "T00:00").toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" })} · {b.time}
                      </td>
                      <td className="px-4 py-3">{b.name}<p className="text-xs text-slate-400">{b.phone}</p></td>
                      <td className="px-4 py-3">{s?.name}<p className="text-xs text-slate-400">{s && rupees(s.price)}</p></td>
                      <td className="px-4 py-3 text-right">
                        <button onClick={() => cancel(b.id)} className="text-xs text-rose-600 hover:underline">Cancel</button>
                      </td>
                    </tr>
                  );
                })}
                {upcoming.length === 0 && (
                  <tr><td colSpan={4} className="px-4 py-8 text-center text-slate-400">No upcoming bookings.</td></tr>
                )}
              </tbody>
            </table>
          </div>
          <div className="flex justify-between text-xs text-slate-400">
            <span>New bookings you make are highlighted. Saved in this browser only.</span>
            <button onClick={() => { localStorage.removeItem(KEY); setBookings(sampleBookings()); }} className="underline">Reset demo</button>
          </div>
        </div>
      )}

      {confirmed && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4" onClick={() => setConfirmed(null)}>
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 text-center" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
            <div className="text-4xl mb-2">✅</div>
            <h3 className="font-semibold text-lg mb-1">Booked!</h3>
            <p className="text-sm text-slate-600 mb-5">
              {SERVICES.find((s) => s.id === confirmed.serviceId)?.name} on{" "}
              {new Date(confirmed.date + "T00:00").toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "short" })} at {confirmed.time}.
              <br />Switch to the owner view to see it in the list.
            </p>
            <button onClick={() => setConfirmed(null)} className="px-5 py-2 rounded-full bg-violet-600 text-white">Done</button>
          </div>
        </div>
      )}
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-white border border-slate-200 p-4">
      <p className="text-xs text-slate-500">{label}</p>
      <p className="text-2xl font-semibold text-violet-700">{value}</p>
    </div>
  );
}
