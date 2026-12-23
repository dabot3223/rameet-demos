"use client";

import { useEffect, useRef, useState } from "react";
import { FAQ, UNKNOWN } from "@/lib/homestayFaq";

type Msg = { from: "guest" | "bot"; text: string; form?: boolean };
type Embed = (texts: string[]) => Promise<number[][]>;

const CDN = "https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1";
const MODEL = "Xenova/all-MiniLM-L6-v2";
const MIN_SCORE = 0.5;
const STARTERS = ["Can I bring my dog?", "Which room suits five people?", "Is there a swimming pool?"];

let engine: Promise<{ embed: Embed; index: { id: string; vec: number[] }[] }> | null = null;

function loadEngine() {
  engine ??= (async () => {
    const lib = await import(/* webpackIgnore: true */ CDN);
    const pipe = await lib.pipeline("feature-extraction", MODEL, { dtype: "q8" });
    const embed: Embed = async (texts) => (await pipe(texts, { pooling: "mean", normalize: true })).tolist();
    const flat = FAQ.flatMap((f) => f.ask.map((q) => ({ id: f.id, q })));
    const vecs = await embed(flat.map((f) => f.q));
    return { embed, index: flat.map((f, i) => ({ id: f.id, vec: vecs[i] })) };
  })();
  engine.catch(() => { engine = null; });
  return engine;
}

async function answer(question: string): Promise<Msg> {
  const { embed, index } = await loadEngine();
  const [q] = await embed([question]);
  let best = { id: "", score: 0 };
  for (const row of index) {
    const score = row.vec.reduce((sum, v, i) => sum + v * q[i], 0);
    if (score > best.score) best = { id: row.id, score };
  }
  const hit = best.score >= MIN_SCORE ? FAQ.find((f) => f.id === best.id) : undefined;
  if (!hit) return { from: "bot", text: UNKNOWN, form: true };
  return { from: "bot", text: hit.answer, form: ["availability", "contact", "not-listed"].includes(hit.id) };
}

export function AskAssistant() {
  const [open, setOpen] = useState(false);
  const [state, setState] = useState<"idle" | "loading" | "ready" | "failed">("idle");
  const [busy, setBusy] = useState(false);
  const [text, setText] = useState("");
  const [msgs, setMsgs] = useState<Msg[]>([
    { from: "bot", text: "Ask me about rooms, prices, breakfast or getting here. I only answer from this homestay's own information." },
  ]);
  const log = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const opener = useRef<HTMLButtonElement>(null);

  function start() {
    setState("loading");
    loadEngine().then(() => setState("ready"), () => setState("failed"));
  }

  function show() {
    setOpen(true);
    if (state === "idle" || state === "failed") start();
  }

  function hide() {
    setOpen(false);
    requestAnimationFrame(() => opener.current?.focus());
  }

  useEffect(() => {
    if (new URLSearchParams(window.location.search).has("chat")) show();
    // Only on first load.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => { if (open) input.current?.focus(); }, [open]);
  useEffect(() => { log.current?.scrollTo({ top: log.current.scrollHeight }); }, [msgs, busy]);

  async function send(question: string) {
    const q = question.trim();
    if (!q || busy) return;
    setText("");
    setMsgs((m) => [...m, { from: "guest", text: q }]);
    setBusy(true);
    try {
      const reply = await answer(q);
      setState("ready");
      setMsgs((m) => [...m, reply]);
    } catch {
      setState("failed");
      setMsgs((m) => [...m, { from: "bot", text: "The assistant couldn't load. Please use the enquiry form instead.", form: true }]);
    } finally {
      setBusy(false);
    }
  }

  if (!open) {
    return (
      <button ref={opener} onClick={show} className="fixed bottom-5 right-5 z-30 px-5 py-3 rounded-md bg-[#1f3a2c] text-[#f4eee3] font-medium shadow-lg hover:bg-[#2a4d3b]">
        Ask a question
      </button>
    );
  }

  return (
    <section
      aria-label="Homestay assistant"
      onKeyDown={(e) => { if (e.key === "Escape") hide(); }}
      className="fixed z-30 inset-x-3 bottom-3 sm:inset-x-auto sm:right-5 sm:bottom-5 sm:w-[400px] h-[min(560px,calc(100dvh-1.5rem))] flex flex-col rounded-lg bg-[#fffdf8] border border-[#2a2118]/15 shadow-2xl overflow-hidden"
    >
      <header className="flex items-center justify-between gap-3 px-5 py-3.5 bg-[#1f3a2c] text-[#f4eee3]">
        <h2 className="font-display text-xl font-semibold">Ask Coconut Lane</h2>
        <button onClick={hide} className="px-2 py-1 text-sm underline underline-offset-4">Close</button>
      </header>

      <div ref={log} role="log" aria-live="polite" className="flex-1 overflow-y-auto px-4 py-4 space-y-3 text-[15px] leading-relaxed">
        {msgs.map((m, i) => (
          <div key={i} className={m.from === "guest" ? "flex justify-end" : ""}>
            <div className={`max-w-[88%] px-4 py-2.5 rounded-lg ${m.from === "guest" ? "bg-[#9c3d24] text-white" : "bg-[#f4eee3]"}`}>
              <p className="break-words">{m.text}</p>
              {m.form && (
                <a href="#enquire" onClick={() => setOpen(false)} className="mt-1.5 inline-block font-medium underline underline-offset-4 text-[#9c3d24]">
                  Open the enquiry form
                </a>
              )}
            </div>
          </div>
        ))}
        {busy && <p className="text-[#2a2118]/60">{state === "ready" ? "Looking that up…" : "Loading the assistant (about 25 MB, first time only)…"}</p>}
        {msgs.length === 1 && (
          <div className="flex flex-col items-start gap-2 pt-1">
            {STARTERS.map((s) => (
              <button key={s} disabled={busy} onClick={() => send(s)} className="text-left px-4 py-2 rounded-md border border-[#2a2118]/25 hover:border-[#9c3d24] hover:text-[#9c3d24]">
                {s}
              </button>
            ))}
          </div>
        )}
      </div>

      <form onSubmit={(e) => { e.preventDefault(); send(text); }} className="flex gap-2 p-3 border-t border-[#2a2118]/12">
        <input ref={input} value={text} onChange={(e) => setText(e.target.value)} maxLength={200} aria-label="Your question" placeholder="Type your question" className="flex-1 min-w-0 px-3 py-2.5 rounded-md border border-[#2a2118]/25 bg-white text-base" />
        <button type="submit" disabled={busy || !text.trim()} className="px-4 rounded-md bg-[#9c3d24] text-white font-medium disabled:opacity-45">Ask</button>
      </form>
      <p className="px-4 pb-3 text-xs text-[#2a2118]/60">
        Demo: a small AI model runs in your browser to match your question to the site&apos;s answers. Nothing you type is sent anywhere.
      </p>
    </section>
  );
}
