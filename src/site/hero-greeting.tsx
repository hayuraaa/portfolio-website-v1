"use client";

import { useEffect, useState, type ReactNode } from "react";

const HOLD_MS = 4500;

/** A handwritten l with an open loop, drawn to match the weight of the heading font. */
function Loops({ count }: { count: number }) {
  const step = 46;
  let d = "M2 57";
  for (let i = 0; i < count; i++) {
    const x = i * step;
    d += ` C${x + 22} 50 ${x + 43} 35 ${x + 43} 19 C${x + 43} 10 ${x + 37} 6 ${x + 30} 6 C${x + 20} 6 ${x + 15} 15 ${x + 15} 28 L${x + 15} 48 C${x + 15} 61 ${x + 21} 67 ${x + 30} 67 C${x + 37} 67 ${x + 43} 63 ${x + 48} 57`;
  }
  const width = count * step + 7;
  return (
    <svg viewBox={`0 0 ${width} 74`} className="mx-[-0.02em] inline-block overflow-visible align-baseline" style={{ height: "0.74em", width: `${width / 100}em` }}>
      <path d={d} fill="none" stroke="currentColor" strokeWidth="12.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Draws the l's of the first word ("Hello", "Halo") as loops. */
function lettering(text: string): ReactNode {
  const end = text.indexOf(" ");
  const word = end < 0 ? text : text.slice(0, end);
  return (
    <>
      <span className="whitespace-nowrap">
        {word.split(/(l+)/).map((part, i) => (/^l+$/.test(part) ? <Loops key={i} count={part.length} /> : part))}
      </span>
      {text.slice(word.length)}
    </>
  );
}

/**
 * The greeting stays put with a faint smear above it. Underneath, each new line drops down from
 * behind the greeting and pushes the old one out below. Needs at least three lines to move.
 * Hovering pauses it, and it stands still for people who prefer reduced motion.
 */
export function HeroGreeting({ greeting, lines }: { greeting: string; lines: string[] }) {
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || lines.length < 3) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => setStep((s) => s + 1), HOLD_MS);
    return () => clearTimeout(timer);
  }, [step, paused, lines.length]);

  const n = lines.length;
  const state = (i: number) => {
    const ahead = (((i - step) % n) + n) % n;
    if (ahead === 0) return "on";
    return ahead === n - 1 && step > 0 ? "gone" : "idle";
  };

  return (
    <div onPointerEnter={(e) => setPaused(e.pointerType === "mouse")} onPointerLeave={() => setPaused(false)}>
      <svg aria-hidden className="absolute size-0">
        <filter id="smear" x="-5%" y="-60%" width="110%" height="220%">
          <feGaussianBlur stdDeviation="0.4 7" />
        </filter>
        <filter id="smear-small" x="-5%" y="-60%" width="110%" height="220%">
          <feGaussianBlur stdDeviation="0.3 4.5" />
        </filter>
      </svg>
      <h1 className="greeting">
        <span className="sr-only">{greeting}</span>
        <span aria-hidden className="smear">
          {lettering(greeting)}
        </span>
        <span aria-hidden className="relative">
          {lettering(greeting)}
        </span>
      </h1>
      <div className="lines display text-ink-faint">
        {lines.map((line, i) => (
          <p key={line} data-state={state(i)} aria-hidden={state(i) !== "on"}>
            {line}
          </p>
        ))}
      </div>
    </div>
  );
}
