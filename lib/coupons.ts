/** Rules for the sample coupon system. Dates are whole days in India, counted from 1970. */
export type Coupon = { code: string; amount: number; until: number; used?: number };
export type Customer = { phone: string; name: string; offers: boolean; visits: number; days: number[]; coupons: Coupon[]; messaged?: number };
export type Rule = { visits: number; amount: number; lasts: number; away: number };
export type Shop = { rule: Rule; customers: Customer[] };

export const RULE: Rule = { visits: 5, amount: 100, lasts: 60, away: 45 };
export const today = (now = Date.now()) => Math.floor((now + 5.5 * 36e5) / 864e5);
export const showDay = (day: number) => new Date(day * 864e5).toLocaleDateString("en-IN", { day: "numeric", month: "long", timeZone: "UTC" });
export const showPhone = (p: string) => `${p.slice(0, 5)} ${p.slice(5)}`;
export const lastVisit = (c: Customer) => c.days[c.days.length - 1];

/** Accepts +91, a leading 0, spaces and dashes. Returns 10 digits or null. */
export function cleanPhone(text: string) {
  let d = text.replace(/\D/g, "");
  if (d.length === 12 && d.startsWith("91")) d = d.slice(2);
  if (d.length === 11 && d.startsWith("0")) d = d.slice(1);
  return /^[6-9]\d{9}$/.test(d) ? d : null;
}

/** Coupons that can still be used, the one ending soonest first. */
export const ready = (c: Customer, day: number) => c.coupons.filter((k) => !k.used && k.until >= day).sort((a, b) => a.until - b.until);

const LETTERS = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
export function newCode(shop: Shop, random = Math.random) {
  const taken = new Set(shop.customers.flatMap((c) => c.coupons.map((k) => k.code)));
  for (;;) {
    const code = "VS" + Array.from({ length: 4 }, () => LETTERS[Math.floor(random() * LETTERS.length)]).join("");
    if (!taken.has(code)) return code;
  }
}

const change = (shop: Shop, phone: string, fn: (c: Customer) => Customer): Shop => ({ ...shop, customers: shop.customers.map((c) => (c.phone === phone ? fn(c) : c)) });
const make = (shop: Shop, day: number): Coupon => ({ code: newCode(shop), amount: shop.rule.amount, until: day + shop.rule.lasts });

/** One visit a day. The visit that completes the card gives a coupon for next time and starts a new card. */
export function addVisit(shop: Shop, phone: string, day: number, code?: string): Shop {
  return change(shop, phone, (c) => {
    if (lastVisit(c) === day) return c;
    const coupons = c.coupons.map((k) => (k.code === code && !k.used && k.until >= day ? { ...k, used: day } : k));
    const full = c.visits + 1 >= shop.rule.visits;
    return { ...c, days: [...c.days, day], visits: full ? 0 : c.visits + 1, coupons: full ? [...coupons, make(shop, day)] : coupons };
  });
}

export function addCustomer(shop: Shop, phone: string, name: string, offers: boolean): Shop {
  if (shop.customers.some((c) => c.phone === phone)) return shop;
  return { ...shop, customers: [...shop.customers, { phone, name, offers, visits: 0, days: [], coupons: [] }] };
}

/** Customers who agreed to offers and have not come for a while, longest first. */
export const away = (shop: Shop, day: number) =>
  shop.customers.filter((c) => c.offers && c.days.length > 0 && day - lastVisit(c) >= shop.rule.away).sort((a, b) => lastVisit(a) - lastVisit(b));

/** Makes sure the customer has a coupon to be told about. */
export const giveOffer = (shop: Shop, phone: string, day: number) => change(shop, phone, (c) => (ready(c, day).length ? c : { ...c, coupons: [...c.coupons, make(shop, day)] }));
export const markMessaged = (shop: Shop, phone: string, day: number) => change(shop, phone, (c) => ({ ...c, messaged: day }));

export function offerText(c: Customer, day: number) {
  const k = ready(c, day)[0];
  return `Hi ${c.name}, we haven't seen you at Vinod & Sons since ${showDay(lastVisit(c))}. Here is ₹${k.amount} off your next visit. Show this code at the counter by ${showDay(k.until)}: ${k.code}\n\nReply STOP if you don't want offers.`;
}

/** Invented customers. */
export function sampleShop(day: number): Shop {
  const c = (n: number, name: string, visits: number, ago: number[], extra: Partial<Customer> = {}): Customer => ({ phone: `900000000${n}`, name, offers: true, visits, days: ago.map((a) => day - a), coupons: [], ...extra });
  return {
    rule: RULE,
    customers: [
      c(1, "Anita", 4, [118, 86, 57, 24]),
      c(2, "Rohan", 0, [150, 121, 92, 61, 30], { coupons: [{ code: "VSR4KT", amount: 100, until: day + 30 }] }),
      c(3, "Meera", 3, [160, 112, 78]),
      c(4, "Joseph", 2, [90, 63]),
      c(5, "Sameer", 1, [51]),
      c(6, "Fatima", 2, [70, 58], { offers: false }),
    ],
  };
}
