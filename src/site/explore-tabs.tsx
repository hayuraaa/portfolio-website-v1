"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

export type Tab = { id: string; label: string; note: string; panel: ReactNode };

/** Tabs that follow the URL hash, so /explore#certificates can be linked. */
export function ExploreTabs({ tabs, label }: { tabs: Tab[]; label: string }) {
  const [active, setActive] = useState(tabs[0].id);
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    const follow = () => {
      const id = window.location.hash.slice(1);
      if (tabs.some((t) => t.id === id)) setActive(id);
    };
    const timer = setTimeout(follow, 0);
    window.addEventListener("hashchange", follow);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("hashchange", follow);
    };
  }, [tabs]);

  const select = (id: string) => {
    setActive(id);
    // Next patches replaceState; keep its state object so back/forward still work.
    history.replaceState(history.state, "", `#${id}`);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const i = tabs.findIndex((t) => t.id === active);
    const next = tabs[(i + step + tabs.length) % tabs.length].id;
    select(next);
    refs.current[next]?.focus();
  };

  return (
    <>
      <div role="tablist" aria-label={label} onKeyDown={onKeyDown} className="-mx-5 flex gap-7 overflow-x-auto border-b border-rule px-5 sm:mx-0 sm:gap-9 sm:px-0">
        {tabs.map((tab) => {
          const on = tab.id === active;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                refs.current[tab.id] = el;
              }}
              type="button"
              role="tab"
              id={`tab-${tab.id}`}
              aria-selected={on}
              aria-controls={`panel-${tab.id}`}
              tabIndex={on ? 0 : -1}
              onClick={() => select(tab.id)}
              className={`shrink-0 border-b-4 pt-2 pb-3 text-lg font-semibold transition-colors -outline-offset-2! ${
                on ? "border-(--thread) text-ink" : "border-transparent text-ink-faint hover:text-ink"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
      {tabs.map((tab) => (
        <div key={tab.id} role="tabpanel" id={`panel-${tab.id}`} aria-labelledby={`tab-${tab.id}`} hidden={tab.id !== active} className="pt-8">
          <p className="max-w-xl text-lg text-ink-soft">{tab.note}</p>
          <div className="mt-8">{tab.panel}</div>
        </div>
      ))}
    </>
  );
}
