"use client";

import { useMemo, useState } from "react";

function nightsBetween(a: string, b: string) {
  if (!a || !b) return 0;
  const d = (new Date(b).getTime() - new Date(a).getTime()) / 86_400_000;
  return d > 0 ? Math.round(d) : 0;
}

export function EnquiryForm({ rooms }: { rooms: string[] }) {
  const now = new Date();
  const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  const [form, setForm] = useState({ name: "", checkIn: "", checkOut: "", guests: "2", room: rooms[0] });
  const [error, setError] = useState("");
  const [sent, setSent] = useState<string | null>(null);
  const nights = useMemo(() => nightsBetween(form.checkIn, form.checkOut), [form.checkIn, form.checkOut]);

  function update(field: keyof typeof form, value: string) {
    setForm((f) => ({ ...f, [field]: value }));
    setError("");
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (form.name.trim().length < 2) return setError("Please enter your name.");
    if (!form.checkIn || !form.checkOut) return setError("Please choose both dates.");
    if (nights < 1) return setError("Check-out must be after check-in.");
    setSent(
      `Hi! I'm ${form.name.trim()}. Is the ${form.room} free from ${form.checkIn} to ${form.checkOut} (${nights} night${
        nights > 1 ? "s" : ""
      }) for ${form.guests} guest${form.guests === "1" ? "" : "s"}?`
    );
  }

  if (sent) {
    return (
      <div className="rounded-lg bg-[#f4eee3] text-[#2a2118] p-6 sm:p-8">
        <h3 className="font-semibold text-lg mb-2">Your message is ready</h3>
        <p className="text-sm text-[#2a2118]/60 mb-4">
          On a real site this opens WhatsApp with the owner&apos;s number and this text filled in:
        </p>
        <div className="rounded-xl bg-white border border-[#2a2118]/15 p-4 text-sm mb-4">{sent}</div>
        <button onClick={() => setSent(null)} className="text-sm text-[#9c3d24] underline underline-offset-4">
          Edit enquiry
        </button>
      </div>
    );
  }

  const input = "w-full rounded-md border border-[#2a2118]/25 px-3 py-2 text-stone-800 bg-white focus:outline-none focus:ring-2 focus:ring-[#9c3d24]";

  return (
    <form onSubmit={submit} className="rounded-lg bg-[#f4eee3] text-[#2a2118] p-6 sm:p-8 space-y-5" noValidate>
      <label className="block text-sm font-medium space-y-1.5">
        Your name
        <input className={input} value={form.name} onChange={(e) => update("name", e.target.value)} placeholder="e.g. Priya" />
      </label>
      <div className="grid grid-cols-2 gap-3">
        <label className="block text-sm font-medium space-y-1.5">
          Check-in
          <input type="date" min={today} className={input} value={form.checkIn} onChange={(e) => update("checkIn", e.target.value)} />
        </label>
        <label className="block text-sm font-medium space-y-1.5">
          Check-out
          <input type="date" min={form.checkIn || today} className={input} value={form.checkOut} onChange={(e) => update("checkOut", e.target.value)} />
        </label>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <label className="block text-sm font-medium space-y-1.5">
          Guests
          <select className={input} value={form.guests} onChange={(e) => update("guests", e.target.value)}>
            {["1", "2", "3", "4", "5"].map((g) => (
              <option key={g}>{g}</option>
            ))}
          </select>
        </label>
        <label className="block text-sm font-medium space-y-1.5">
          Room
          <select className={input} value={form.room} onChange={(e) => update("room", e.target.value)}>
            {rooms.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
        </label>
      </div>
      {nights > 0 && <p className="text-sm text-[#2a2118]/60">{nights} night{nights > 1 ? "s" : ""}</p>}
      {error && <p className="text-sm text-[#9c3d24]" role="alert">{error}</p>}
      <button type="submit" className="w-full py-3 rounded-md bg-[#1f3a2c] hover:bg-[#16291f] text-white font-medium">
        Send enquiry
      </button>
    </form>
  );
}
