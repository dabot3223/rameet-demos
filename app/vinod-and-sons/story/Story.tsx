"use client";

import { useEffect, useRef } from "react";
import { photo } from "../photos";
import { PlainScissors } from "../Scissors";

const LAST = 6;
const HOLD = 0.1; // share of each step where the scene rests before the next one arrives
const SPEED = 0.85; // scenes per second at most, so a fast swipe still shows every transition
const clamp = (n: number) => Math.min(1, Math.max(0, n));

/**
 * One visit to the salon. Scrolling plays it: the page scrolls natively and this only turns the position into
 * progress (--t) for each scene. Without JavaScript, or with reduced motion, the scenes are ordinary sections.
 */
export function Story({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current!;
    const st = stage.current!;
    const scenes = [...st.querySelectorAll<HTMLElement>(":scope > .vs-scene")];
    const query = matchMedia("(prefers-reduced-motion: no-preference) and (min-height: 480px)");
    let frame = 0;
    let current = -1;
    let before = 0;
    let settle = 0;
    const page = document.documentElement;

    const target = () => {
      const step = (el.offsetHeight - st.offsetHeight) / LAST;
      const top = parseFloat(getComputedStyle(st).top) || 0;
      return Math.max(0, (top - el.getBoundingClientRect().top) / step);
    };
    const draw = () => {
      const t = scenes.map((_, i) => (i === 0 ? 1 : clamp((current - (i - 1) - HOLD) / (1 - HOLD))));
      scenes.forEach((scene, i) => {
        scene.style.setProperty("--t", t[i].toFixed(4));
        const shown = t[i] > 0 && !(t[i + 1] === 1);
        scene.style.visibility = shown ? "visible" : "hidden";
      });
    };
    const tick = (now: number) => {
      const to = Math.min(LAST, target());
      const gap = to - current;
      const dt = Math.min(50, now - before);
      // Follow the finger, but never faster than SPEED. When the story is off screen (a menu jump), just catch up.
      const away = el.getBoundingClientRect().bottom < 80;
      if (current < 0 || away || Math.abs(gap) < 0.0008) current = to;
      else {
        const most = (SPEED * dt) / 1000;
        current += Math.max(-most, Math.min(most, gap * (1 - Math.exp(-dt / 95))));
      }
      before = now;
      draw();
      frame = current === to ? 0 : requestAnimationFrame(tick);
    };
    const release = () => page.classList.remove("vs-snap");
    const link = (e: MouseEvent) => {
      if ((e.target as Element).closest?.('a[href^="#"]')) release();
    };
    // Stops hold only while the story plays. Once its last scene has settled, the page scrolls freely again.
    const stops = () => {
      clearTimeout(settle);
      const at = target();
      if (at < LAST - 0.05) page.classList.add("vs-snap");
      else settle = window.setTimeout(() => (at > LAST + 0.05 || current > LAST - 0.02 ? release() : stops()), 180);
    };
    const wake = () => {
      stops();
      if (frame) return;
      before = performance.now();
      frame = requestAnimationFrame(tick);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      clearTimeout(settle);
      release();
      frame = 0;
      removeEventListener("scroll", wake);
      removeEventListener("resize", wake);
      document.removeEventListener("click", link, true);
    };
    const start = () => {
      stop();
      el.classList.toggle("vs-live", query.matches);
      if (query.matches) {
        current = -1;
        addEventListener("scroll", wake, { passive: true });
        addEventListener("resize", wake);
        document.addEventListener("click", link, true);
        wake();
      } else {
        scenes.forEach((s) => s.removeAttribute("style"));
      }
    };
    start();
    query.addEventListener("change", start);
    return () => {
      stop();
      query.removeEventListener("change", start);
    };
  }, []);

  return (
    <div ref={root} className="vs-story">
      {Array.from({ length: LAST + 1 }, (_, i) => (
        <span key={i} className="vs-stop" style={{ "--i": i } as React.CSSProperties} aria-hidden="true" />
      ))}
      <div ref={stage} className="vs-stage">
        <section id="top" className="vs-scene"><div className="vs-clip">{children}</div></section>

        <section className="vs-scene vs-door">
          <div className="vs-clip bg-[#171c1a] text-white">
            <Stairs />
            <div className="vs-words">
              <h2 className="vs-big">Up one floor.</h2>
              <p className="vs-sub">Vasco Arcade, beside the Fish Market. Open 9 AM to 10 PM, closed on Monday.</p>
            </div>
          </div>
          <PlainScissors className="vs-cutter" />
        </section>

        <section className="vs-scene vs-wash">
          <div className="vs-clip bg-[#10231f] text-white">
            <Picture name="wash" />
            <div className="vs-words">
              <h2 className="vs-big">First, lean back.</h2>
              <p className="vs-sub">Hair wash and hair spa.</p>
            </div>
          </div>
        </section>

        <section className="vs-scene vs-cut">
          <div className="vs-clip bg-[#171c1a] text-white">
            <Picture name="cut" />
            <div className="vs-words">
              <h2 className="vs-big">Then, the cut.</h2>
              <p className="vs-sub">Ask for Yogesh, Akbar or Suraj. Customers thank them by name in Google reviews.</p>
            </div>
          </div>
          <div className="vs-comb" aria-hidden="true" />
        </section>

        <section className="vs-scene vs-smooth">
          <div className="vs-clip bg-[#e9e2da]">
            <Picture name="straighten" />
            <div className="vs-words">
              <h2 className="vs-big">Smooth it out.</h2>
              <p className="vs-sub">Keratin treatment and smoothening.</p>
            </div>
          </div>
        </section>

        <section className="vs-scene vs-look">
          <div className="vs-clip bg-[#087f68] text-white">
            <div className="vs-mirror">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img {...photo("ladies")} alt={photo("ladies").alt} sizes="(min-width: 768px) 60vh, 80vw" />
            </div>
            <div className="vs-words">
              <h2 className="vs-big">“My all time fixed salon”</h2>
              <p className="vs-sub">Nitish Chauhan, who says he would travel 4 to 5 kilometres to visit. The salon is rated 4.6 from 90 Google reviews.</p>
            </div>
          </div>
        </section>

        <section className="vs-scene vs-cape">
          <div className="vs-clip bg-white">
            <div className="vs-words">
              <h2 className="vs-big text-[#087f68]">Your turn.</h2>
              <p className="vs-sub">See what it costs, then ask for a time.</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

function Picture({ name }: { name: "wash" | "cut" | "straighten" }) {
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img {...photo(name)} alt={photo(name).alt} sizes="100vw" className="vs-picture" />
      <span className="vs-note">Sample photo</span>
    </>
  );
}

/** A flight of steps to a lit first-floor door. */
function Stairs() {
  const steps = 7;
  return (
    <svg viewBox="0 0 700 700" preserveAspectRatio="xMaxYMax meet" className="vs-stairs" aria-hidden="true">
      <rect x="548" y="60" width="122" height="220" fill="#b9c522" />
      <circle cx="568" cy="176" r="7" fill="#171c1a" />
      {Array.from({ length: steps }, (_, i) => (
        <g key={i}>
          <rect x={i * 90} y={640 - i * 60} width={710 - i * 90} height={70} fill={i % 2 ? "#087f68" : "#066553"} />
          <rect x={i * 90} y={640 - i * 60} width={710 - i * 90} height="7" fill="#7cc9b8" />
        </g>
      ))}
    </svg>
  );
}
