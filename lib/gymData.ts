export type Plan = "Monthly" | "Quarterly" | "Yearly";

export interface Member {
  id: string;
  name: string;
  phone: string;
  plan: Plan;
  trainer: string;
  joined: string; // ISO date
  expires: string; // ISO date
}

export const PLAN_PRICE: Record<Plan, number> = { Monthly: 1500, Quarterly: 4000, Yearly: 14000 };
export const PLAN_DAYS: Record<Plan, number> = { Monthly: 30, Quarterly: 90, Yearly: 365 };

export const TRAINERS = [
  { name: "Arjun", focus: "Strength", members: 0 },
  { name: "Neha", focus: "Weight loss", members: 0 },
  { name: "Kiran", focus: "CrossFit", members: 0 },
];

const FIRST = ["Aarav", "Diya", "Rohan", "Sana", "Vikram", "Ishita", "Kabir", "Meera", "Aditya", "Riya", "Farhan", "Tanvi", "Nikhil", "Pooja", "Yash", "Ananya", "Dev", "Kavya", "Omkar", "Sneha", "Rahul", "Zoya", "Pranav", "Shreya"];
const LAST = ["Naik", "Dsouza", "Kamat", "Shetty", "Fernandes", "Gaonkar", "Prabhu", "Rodrigues", "Sawant", "Pai"];

// Small deterministic random so the sample data is the same on every visit.
function rng(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
}

// Local calendar dates (not UTC), so early-morning IST shows the right day.
export function localIso(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export function addDays(base: Date, days: number) {
  const d = new Date(base);
  d.setDate(d.getDate() + days);
  return localIso(d);
}

export function daysLeft(expires: string, today = new Date()) {
  const t = new Date(localIso(today) + "T00:00").getTime();
  return Math.round((new Date(expires + "T00:00").getTime() - t) / 86_400_000);
}

export function sampleMembers(today = new Date()): Member[] {
  const r = rng(42);
  const plans: Plan[] = ["Monthly", "Monthly", "Monthly", "Quarterly", "Quarterly", "Yearly"];
  return FIRST.map((first, i) => {
    const plan = plans[Math.floor(r() * plans.length)];
    // Spread expiry dates from 12 days ago to the end of the plan length ahead.
    const expiresIn = Math.floor(r() * (PLAN_DAYS[plan] + 12)) - 12;
    const expires = addDays(today, expiresIn);
    const joined = addDays(new Date(expires + "T00:00"), -PLAN_DAYS[plan]);
    return {
      id: `m${i + 1}`,
      name: `${first} ${LAST[Math.floor(r() * LAST.length)]}`,
      phone: `+91 9${String(Math.floor(r() * 1e9)).padStart(9, "0").slice(0, 4)} XXXXX`,
      plan,
      trainer: TRAINERS[Math.floor(r() * TRAINERS.length)].name,
      joined,
      expires,
    };
  });
}

// Earnings for the last 6 months: sample history plus the current month from live members.
export function monthlyEarnings(members: Member[], today = new Date()) {
  const r = rng(7);
  const months: { label: string; amount: number }[] = [];
  for (let i = 5; i >= 0; i--) {
    const d = new Date(today.getFullYear(), today.getMonth() - i, 1);
    const label = d.toLocaleString("en-IN", { month: "short" });
    let amount: number;
    if (i === 0) {
      // Sample walk-in / personal-training income so far this month, plus real joins and renewals.
      const daysInMonth = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
      const soFar = Math.round(((42000 * today.getDate()) / daysInMonth) / 500) * 500;
      amount = soFar + members
        .filter((m) => {
          const j = new Date(m.joined + "T00:00");
          return j.getMonth() === d.getMonth() && j.getFullYear() === d.getFullYear();
        })
        .reduce((sum, m) => sum + PLAN_PRICE[m.plan], 0);
    } else {
      amount = Math.round((38000 + r() * 22000) / 500) * 500;
    }
    months.push({ label, amount });
  }
  return months;
}

export const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;
