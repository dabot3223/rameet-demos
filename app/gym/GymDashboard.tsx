"use client";

import { useEffect, useMemo, useState } from "react";
import {
  localIso,
  PLAN_DAYS,
  PLAN_PRICE,
  TRAINERS,
  addDays,
  daysLeft,
  monthlyEarnings,
  rupees,
  sampleMembers,
  type Member,
  type Plan,
} from "@/lib/gymData";

const KEY = "pulsegym-demo-members-v1";
type Tab = "overview" | "members" | "trainers";
type Status = "all" | "active" | "due" | "expired";

function statusOf(m: Member) {
  const d = daysLeft(m.expires);
  if (d < 0) return { key: "expired" as const, label: `Expired ${-d}d ago`, cls: "text-[#f08b6e]" };
  if (d <= 7) return { key: "due" as const, label: d === 0 ? "Due today" : `Due in ${d}d`, cls: "text-[#e8c547]" };
  return { key: "active" as const, label: `${d} days left`, cls: "text-[#ecebe4]/60" };
}

export function GymDashboard() {
  const [members, setMembers] = useState<Member[] | null>(null);
  const [tab, setTab] = useState<Tab>("overview");
  const [query, setQuery] = useState("");
  const [planFilter, setPlanFilter] = useState<"all" | Plan>("all");
  const [statusFilter, setStatusFilter] = useState<Status>("all");
  const [remind, setRemind] = useState<Member | null>(null);
  const [showAdd, setShowAdd] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(KEY);
      setMembers(saved ? JSON.parse(saved) : sampleMembers());
    } catch {
      setMembers(sampleMembers());
    }
  }, []);

  useEffect(() => {
    if (members) localStorage.setItem(KEY, JSON.stringify(members));
  }, [members]);

  const stats = useMemo(() => {
    if (!members) return null;
    const active = members.filter((m) => daysLeft(m.expires) >= 0);
    const due = members.filter((m) => {
      const d = daysLeft(m.expires);
      return d >= 0 && d <= 7;
    });
    const expired = members.filter((m) => daysLeft(m.expires) < 0);
    const earnings = monthlyEarnings(members);
    return { active, due, expired, earnings, thisMonth: earnings[earnings.length - 1].amount };
  }, [members]);

  const filtered = useMemo(() => {
    if (!members) return [];
    const q = query.trim().toLowerCase();
    return members
      .filter((m) => (q ? m.name.toLowerCase().includes(q) : true))
      .filter((m) => (planFilter === "all" ? true : m.plan === planFilter))
      .filter((m) => (statusFilter === "all" ? true : statusOf(m).key === statusFilter))
      .sort((a, b) => daysLeft(a.expires) - daysLeft(b.expires));
  }, [members, query, planFilter, statusFilter]);

  if (!members || !stats) {
    return <div className="p-10 text-zinc-500">Loading dashboard…</div>;
  }

  function renew(id: string) {
    const today = new Date();
    setMembers((ms) =>
      ms!.map((m) => {
        if (m.id !== id) return m;
        const start = daysLeft(m.expires) > 0 ? new Date(m.expires + "T00:00") : today;
        return { ...m, joined: localIso(today), expires: addDays(start, PLAN_DAYS[m.plan]) };
      })
    );
    setRemind(null);
  }

  function remove(id: string) {
    setMembers((ms) => ms!.filter((m) => m.id !== id));
  }

  function reset() {
    localStorage.removeItem(KEY);
    setMembers(sampleMembers());
  }

  const max = Math.max(...stats.earnings.map((e) => e.amount), 1);
  const trainerCounts = TRAINERS.map((t) => ({
    ...t,
    members: members.filter((m) => m.trainer === t.name && daysLeft(m.expires) >= 0).length,
  }));

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="font-display text-2xl font-semibold">
            PulseGym <span className="text-[#ecebe4]/45 font-normal">Admin</span>
          </h1>
          <p className="text-sm text-zinc-500">
            {new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" })}
          </p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => { setShowAdd(true); setTab("members"); }} className="px-4 py-2 rounded-lg bg-[#e8c547] hover:bg-[#f0d36a] text-[#151412] font-semibold text-sm">
            Add member
          </button>
          <button onClick={reset} className="px-3 py-2 rounded-lg border border-zinc-700 hover:border-zinc-500 text-sm text-zinc-300">
            Reset demo
          </button>
        </div>
      </div>

      <nav className="flex gap-1 border-b border-zinc-800 mb-6" role="tablist">
        {(["overview", "members", "trainers"] as Tab[]).map((t) => (
          <button
            key={t}
            role="tab"
            aria-selected={tab === t}
            onClick={() => setTab(t)}
            className={`px-4 py-2 text-sm capitalize border-b-2 -mb-px ${
              tab === t ? "border-[#e8c547] text-white" : "border-transparent text-zinc-400 hover:text-zinc-200"
            }`}
          >
            {t}
          </button>
        ))}
      </nav>

      {tab === "overview" && (
        <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr]">
          <section aria-labelledby="today">
            <h2 id="today" className="font-display text-3xl sm:text-4xl font-semibold leading-tight max-w-xl">
              {stats.due.length + stats.expired.length === 0
                ? "Nobody needs a reminder today."
                : `${stats.due.length} renewal${stats.due.length === 1 ? "" : "s"} due this week, ${stats.expired.length} expired.`}
            </h2>
            <p className="mt-3 text-[#ecebe4]/60">
              {stats.active.length} of {members.length} members active · send a reminder, then mark them renewed.
            </p>
            {stats.due.length + stats.expired.length > 0 && (
              <ul className="mt-8 border-t border-[#ecebe4]/12">
                {[...stats.due, ...stats.expired]
                  .sort((a, b) => daysLeft(a.expires) - daysLeft(b.expires))
                  .map((m) => {
                    const s = statusOf(m);
                    return (
                      <li key={m.id} className="grid grid-cols-[1fr_auto] sm:grid-cols-[1.4fr_1fr_1fr_auto] items-center gap-x-4 gap-y-1 py-3.5 border-b border-[#ecebe4]/12">
                        <p className="font-medium truncate">{m.name}</p>
                        <p className={`text-sm order-3 sm:order-none ${s.key === "expired" ? "text-[#f08b6e]" : "text-[#e8c547]"}`}>{s.label}</p>
                        <p className="hidden sm:block text-sm text-[#ecebe4]/55 tnum">{m.plan} · {rupees(PLAN_PRICE[m.plan])}</p>
                        <button onClick={() => setRemind(m)} className="row-span-2 sm:row-span-1 text-sm px-3 py-1.5 rounded-md border border-[#ecebe4]/25 hover:border-[#e8c547] hover:text-[#e8c547]">
                          Remind
                        </button>
                      </li>
                    );
                  })}
              </ul>
            )}
          </section>

          <section aria-labelledby="earn" className="lg:border-l lg:border-[#ecebe4]/12 lg:pl-10">
            <h2 id="earn" className="text-sm text-[#ecebe4]/60">Collected in {stats.earnings[stats.earnings.length - 1].label}</h2>
            <p className="font-display text-5xl font-semibold mt-1 tnum">{rupees(stats.thisMonth)}</p>
            <p className="text-sm text-[#ecebe4]/50 mt-1">Month so far, including renewals</p>
            <div className="mt-8 space-y-2.5" aria-label="Earnings over the last six months">
              {stats.earnings.map((e, i) => {
                const last = i === stats.earnings.length - 1;
                return (
                  <div key={e.label} className="grid grid-cols-[2.5rem_1fr_3.5rem] items-center gap-3 text-sm">
                    <span className="text-[#ecebe4]/55">{e.label}</span>
                    <div className="h-2.5 rounded-sm bg-[#ecebe4]/8">
                      <div className={`h-full rounded-sm ${last ? "bg-[#e8c547]" : "bg-[#ecebe4]/35"}`} style={{ width: `${Math.max(3, (e.amount / max) * 100)}%` }} title={rupees(e.amount)} />
                    </div>
                    <span className="text-right tnum font-mono text-xs text-[#ecebe4]/70">{(e.amount / 1000).toFixed(1)}k</span>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      )}

      {tab === "members" && (
        <div className="space-y-4">
          {showAdd && (
            <AddMember
              onCancel={() => setShowAdd(false)}
              onAdd={(m) => {
                setMembers((ms) => [m, ...ms!]);
                setShowAdd(false);
              }}
            />
          )}
          <div className="flex flex-wrap gap-2">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name…"
              className="flex-1 min-w-48 rounded-lg bg-[#1c1b18] border border-zinc-800 px-3 py-2 text-sm focus:outline-none focus:border-[#e8c547]"
            />
            <select value={planFilter} onChange={(e) => setPlanFilter(e.target.value as "all" | Plan)} className="rounded-lg bg-[#1c1b18] border border-zinc-800 px-3 py-2 text-sm">
              <option value="all">All plans</option>
              <option>Monthly</option>
              <option>Quarterly</option>
              <option>Yearly</option>
            </select>
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as Status)} className="rounded-lg bg-[#1c1b18] border border-zinc-800 px-3 py-2 text-sm">
              <option value="all">All statuses</option>
              <option value="active">Active</option>
              <option value="due">Due in 7 days</option>
              <option value="expired">Expired</option>
            </select>
          </div>
          <div className="rounded-lg border border-zinc-800 overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-[#1c1b18] text-zinc-400 text-left">
                <tr>
                  <th className="px-4 py-3 font-medium">Member</th>
                  <th className="px-4 py-3 font-medium">Plan</th>
                  <th className="px-4 py-3 font-medium hidden sm:table-cell">Trainer</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((m) => {
                  const s = statusOf(m);
                  return (
                    <tr key={m.id} className="border-t border-zinc-800/70 hover:bg-[#1c1b18]/60">
                      <td className="px-4 py-3">
                        <p>{m.name}</p>
                        <p className="text-xs text-zinc-500">{m.phone}</p>
                      </td>
                      <td className="px-4 py-3">
                        {m.plan}
                        <p className="text-xs text-zinc-500">{rupees(PLAN_PRICE[m.plan])}</p>
                      </td>
                      <td className="px-4 py-3 hidden sm:table-cell">{m.trainer}</td>
                      <td className="px-4 py-3">
                        <span className={`text-sm ${s.cls}`}>{s.label}</span>
                      </td>
                      <td className="px-4 py-3 text-right whitespace-nowrap">
                        <button onClick={() => setRemind(m)} className="text-sm text-[#e8c547] hover:underline underline-offset-4 mr-4">Remind</button>
                        <button onClick={() => remove(m.id)} className="text-sm text-[#ecebe4]/45 hover:text-[#f08b6e]">Remove</button>
                      </td>
                    </tr>
                  );
                })}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-4 py-8 text-center text-zinc-500">No members match.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-zinc-500">{filtered.length} of {members.length} members · changes are saved in this browser only</p>
        </div>
      )}

      {tab === "trainers" && (
        <div className="grid gap-4 sm:grid-cols-3">
          {trainerCounts.map((t) => (
            <div key={t.name} className="rounded-lg border border-zinc-800 bg-[#1c1b18] p-5">
              <div className="w-11 h-11 rounded-md border border-[#ecebe4]/25 flex items-center justify-center font-display font-semibold mb-4">
                {t.name[0]}
              </div>
              <h3 className="font-semibold">{t.name}</h3>
              <p className="text-sm text-zinc-400 mb-3">{t.focus}</p>
              <p className="text-2xl font-semibold">{t.members}</p>
              <p className="text-xs text-zinc-500">active members assigned</p>
            </div>
          ))}
        </div>
      )}

      {remind && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4" onClick={() => setRemind(null)}>
          <div className="w-full max-w-md rounded-lg bg-[#1c1b18] border border-zinc-700 p-6" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
            <h3 className="font-semibold mb-1">WhatsApp reminder</h3>
            <p className="text-xs text-zinc-500 mb-4">
              In the real app this is sent automatically through the WhatsApp Business API.
            </p>
            <div className="rounded-lg bg-[#0b3d2e] text-emerald-50 p-4 text-sm leading-relaxed mb-5">
              Hi {remind.name.split(" ")[0]} 👋 your PulseGym <strong>{remind.plan}</strong> plan{" "}
              {daysLeft(remind.expires) < 0 ? "has expired" : `ends on ${new Date(remind.expires + "T00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short" })}`}
              . Renew for {rupees(PLAN_PRICE[remind.plan])} at the front desk or reply RENEW. See you at the gym! 💪
            </div>
            <div className="flex justify-end gap-2">
              <button onClick={() => setRemind(null)} className="px-4 py-2 rounded-lg text-sm text-zinc-300 hover:bg-zinc-800">Close</button>
              <button onClick={() => renew(remind.id)} className="px-4 py-2 rounded-lg text-sm bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-semibold">
                Mark as renewed
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function AddMember({ onAdd, onCancel }: { onAdd: (m: Member) => void; onCancel: () => void }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [plan, setPlan] = useState<Plan>("Monthly");
  const [trainer, setTrainer] = useState(TRAINERS[0].name);
  const [error, setError] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (name.trim().length < 2) return setError("Enter the member's name.");
    if (!/^[0-9+\s-]{10,15}$/.test(phone.trim())) return setError("Enter a valid phone number (10–15 digits).");
    const today = new Date();
    onAdd({
      id: `m${Date.now()}`,
      name: name.trim(),
      phone: phone.trim(),
      plan,
      trainer,
      joined: localIso(today),
      expires: addDays(today, PLAN_DAYS[plan]),
    });
  }

  const field = "rounded-lg bg-[#151412] border border-zinc-800 px-3 py-2 text-sm w-full focus:outline-none focus:border-[#e8c547]";
  return (
    <form onSubmit={submit} className="rounded-lg border border-[#e8c547]/40 bg-[#1c1b18] p-4 grid gap-3 sm:grid-cols-5 items-end" noValidate>
      <label className="text-xs text-zinc-400 sm:col-span-2">Name<input className={field} value={name} onChange={(e) => { setName(e.target.value); setError(""); }} /></label>
      <label className="text-xs text-zinc-400">Phone<input className={field} value={phone} onChange={(e) => { setPhone(e.target.value); setError(""); }} placeholder="98XXXXXXXX" /></label>
      <label className="text-xs text-zinc-400">Plan
        <select className={field} value={plan} onChange={(e) => setPlan(e.target.value as Plan)}>
          {(Object.keys(PLAN_PRICE) as Plan[]).map((p) => <option key={p} value={p}>{p} · {rupees(PLAN_PRICE[p])}</option>)}
        </select>
      </label>
      <label className="text-xs text-zinc-400">Trainer
        <select className={field} value={trainer} onChange={(e) => setTrainer(e.target.value)}>
          {TRAINERS.map((t) => <option key={t.name}>{t.name}</option>)}
        </select>
      </label>
      {error && <p className="sm:col-span-5 text-sm text-rose-300" role="alert">{error}</p>}
      <div className="sm:col-span-5 flex justify-end gap-2">
        <button type="button" onClick={onCancel} className="px-4 py-2 rounded-lg text-sm text-zinc-300 hover:bg-zinc-800">Cancel</button>
        <button type="submit" className="px-4 py-2 rounded-lg text-sm bg-[#e8c547] hover:bg-[#f0d36a] text-[#151412] font-semibold">Add member</button>
      </div>
    </form>
  );
}
