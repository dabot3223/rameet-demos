/** Opening hours from the gym's public Google listing, checked 29 December 2026. */
export const SESSIONS = [
  { name: "Morning", open: 5 * 60 + 30, close: 11 * 60 + 30 },
  { name: "Evening", open: 16 * 60, close: 22 * 60 },
] as const;

export const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export function clock(min: number) {
  const h = Math.floor(min / 60);
  const m = min % 60;
  return `${((h + 11) % 12) + 1}${m ? `:${String(m).padStart(2, "0")}` : ""} ${h < 12 ? "AM" : "PM"}`;
}

/** day: 0 = Sunday. minutes: since midnight, India time. */
export function statusAt(day: number, minutes: number) {
  if (day !== 0) {
    const now = SESSIONS.find((s) => minutes >= s.open && minutes < s.close);
    if (now) return { open: true, text: `Open now, until ${clock(now.close)}` };
    const later = SESSIONS.find((s) => minutes < s.open);
    if (later) return { open: false, text: `Closed now, opens at ${clock(later.open)}` };
  }
  const next = day === 6 ? "on Monday" : "tomorrow";
  return { open: false, text: `Closed now, opens ${next} at ${clock(SESSIONS[0].open)}` };
}

export function indiaNow(date: Date) {
  const india = new Date(date.getTime() + 330 * 60_000);
  return { day: india.getUTCDay(), minutes: india.getUTCHours() * 60 + india.getUTCMinutes() };
}
