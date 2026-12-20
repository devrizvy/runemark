"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import { cn } from "@/lib/utils";

/* ─── Currency combobox — searchable, keyboard-navigable replacement for
       the native select. Matches the hairline editorial system. ─── */

export default function CurrencySelect({
  value,
  options,
  onChange,
  label,
}: {
  value: string;
  options: string[];
  onChange: (value: string) => void;
  /** Accessible name, e.g. "You send currency". */
  label: string;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return options;
    return options.filter(
      (code) =>
        code.toLowerCase().includes(q) ||
        currencyLabel(code).toLowerCase().includes(q),
    );
  }, [options, query]);

  // Keep the active option aligned with the filtered list + selection.
  useEffect(() => {
    setActiveIdx(Math.max(0, filtered.indexOf(value)));
  }, [query, filtered, value]);

  // Close on outside pointer.
  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("pointerdown", onPointer);
    return () => document.removeEventListener("pointerdown", onPointer);
  }, [open]);

  const openPanel = () => {
    setQuery("");
    setOpen(true);
  };

  const commit = (code: string) => {
    onChange(code);
    setOpen(false);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (!open) {
      if (e.key === "Enter" || e.key === "ArrowDown" || e.key === " ") {
        e.preventDefault();
        openPanel();
      }
      return;
    }
    if (e.key === "Escape") {
      e.preventDefault();
      setOpen(false);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIdx((i) => Math.min(i + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIdx((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const code = filtered[activeIdx];
      if (code) commit(code);
    }
  };

  return (
    <div ref={rootRef} className="relative shrink-0" onKeyDown={onKeyDown}>
      {/* Trigger */}
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={label}
        onClick={() => (open ? setOpen(false) : openPanel())}
        className="flex h-11 w-28 items-center justify-between gap-2 border border-[#3A3A46] bg-[#0A0A0D] px-3 text-left transition-colors duration-150 hover:border-[#FF5722] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A3A46]"
      >
        <span className="font-chrome text-[14px] font-bold text-[#F8FAFC]">
          {value}
        </span>
        <svg
          aria-hidden="true"
          viewBox="0 0 12 8"
          className={cn(
            "h-2 w-3 fill-none stroke-[#94A3B8] stroke-[1.5] transition-transform duration-150",
            open && "rotate-180",
          )}
        >
          <path d="M1 1.5 6 6.5 11 1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {/* Panel */}
      {open ? (
        <div
          role="listbox"
          aria-label={label}
          className="absolute right-0 z-40 mt-2 w-64 border border-[#3A3A46] bg-[#141419] shadow-[0_12px_32px_rgba(0,0,0,0.5)]"
        >
          <input
            ref={searchRef}
            type="text"
            role="combobox"
            aria-controls="fx-currency-list"
            aria-activedescendant={filtered[activeIdx] ? `fx-opt-${filtered[activeIdx]}` : undefined}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter currencies…"
            autoFocus
            className="w-full border-b border-[#24242C] bg-[#141419] px-3 py-2.5 font-chrome text-[13px] text-[#F8FAFC] placeholder:text-[#3A3A46] focus:outline-none"
          />
          <ul
            id="fx-currency-list"
            className="max-h-64 overflow-y-auto py-1 [scrollbar-width:thin]"
          >
            {filtered.length === 0 ? (
              <li className="px-3 py-3 font-chrome text-[13px] text-[#3A3A46]">
                No match
              </li>
            ) : null}
            {filtered.map((code, i) => {
              const selected = code === value;
              return (
                <li key={code}>
                  <button
                    type="button"
                    id={`fx-opt-${code}`}
                    role="option"
                    aria-selected={selected}
                    onMouseEnter={() => setActiveIdx(i)}
                    onClick={() => commit(code)}
                    className={cn(
                      "flex w-full items-center justify-between gap-3 px-3 py-2.5 text-left transition-colors duration-150",
                      i === activeIdx ? "bg-[#1A1A21]" : "",
                      selected ? "border-l-2 border-[#FF5722]" : "border-l-2 border-transparent",
                    )}
                  >
                    <span
                      className={cn(
                        "font-chrome text-[13px] font-bold",
                        selected ? "text-[#FF5722]" : "text-[#F8FAFC]",
                      )}
                    >
                      {code}
                    </span>
                    <span className="truncate text-[12px] text-[#94A3B8]">
                      {currencyLabel(code)}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      ) : null}
    </div>
  );
}

/** Names are passed by the parent through a data attribute-free lookup to
 *  keep this component dependency-light. */
const NAMES: Record<string, string> = {
  BDT: "Bangladeshi Taka",
  INR: "Indian Rupee",
  USD: "US Dollar",
  EUR: "Euro",
  GBP: "British Pound",
  AUD: "Australian Dollar",
  CAD: "Canadian Dollar",
  SGD: "Singapore Dollar",
  MYR: "Malaysian Ringgit",
  AED: "UAE Dirham",
  SAR: "Saudi Riyal",
  QAR: "Qatari Riyal",
  JPY: "Japanese Yen",
  CNY: "Chinese Yuan",
  CHF: "Swiss Franc",
  SEK: "Swedish Krona",
  NOK: "Norwegian Krone",
  KRW: "South Korean Won",
  THB: "Thai Baht",
  PKR: "Pakistani Rupee",
  NPR: "Nepalese Rupee",
  LKR: "Sri Lankan Rupee",
  TRY: "Turkish Lira",
  ZAR: "South African Rand",
  NZD: "New Zealand Dollar",
  HKD: "Hong Kong Dollar",
};

function currencyLabel(code: string): string {
  return NAMES[code] ?? code;
}
