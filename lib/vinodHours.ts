import { clock } from "./handstandHours";

/** From the salon's public Google listing, 30 December 2026: 9 AM to 10 PM, closed on Monday. */
export const OPEN = 9 * 60;
export const CLOSE = 22 * 60;

/** day: 0 = Sunday. minutes: since midnight, India time. */
export function salonStatus(day: number, minutes: number) {
  if (day === 1) return { open: false, text: `Closed on Monday, opens tomorrow at ${clock(OPEN)}` };
  if (minutes < OPEN) return { open: false, text: `Closed now, opens at ${clock(OPEN)}` };
  if (minutes < CLOSE) return { open: true, text: `Open now, until ${clock(CLOSE)}` };
  return { open: false, text: `Closed now, opens ${day === 0 ? "on Tuesday" : "tomorrow"} at ${clock(OPEN)}` };
}
