"use client";

import { useEffect, useMemo, useState } from "react";

import {
  buildTradeSummary,
  corridorBadge,
  convert,
  currencyName,
  generateFxReference,
  getSecurityTier,
  toUsd,
  type FxRatesPayload,
  type SecurityTier,
} from "@/lib/fx";
import CurrencySelect from "@/components/exchange/currency-select";
import { FX_COMPLIANCE, FX_HANDOFF } from "@/config/fx";
import { cn } from "@/lib/utils";

/* ─── FX board — indicative calculator → security tier → terms gate →
       social handoff. EN | বাংলা labels; বাংলা renders in Hind Siliguri. ─── */

type Lang = "en" | "bn";

const COPY = {
  en: {
    title: "Live indicative rates",
    disclaimer: "Indicative only — the final rate is confirmed in chat.",
    stale: "Live feed unreachable — showing the locked catalog rate. Only the INR → BDT corridor is available right now.",
    updated: "Updated",
    amount: "You send",
    receive: "You receive",
    securityTier: "Security preview",
    tierNotes: {
      Standard: "Baseline identity check in chat.",
      Enhanced: "Name-match + phone verification before settlement.",
      "High-Value": "Live video/ID check; settlement may be split into tranches.",
    } as Record<SecurityTier, string>,
    gateTitle: "Before you open chat",
    gateIntro: "Three things to know — then the chat actions unlock.",
    gateRules: [
      "No funds move on this website. Every exchange is settled off-site, in chat, after the plan is agreed.",
      "Only chat with a verified Runemark handle. Check the handle spelling before you send anything.",
      "Rates are indicative. The final rate is locked in chat at the moment you confirm.",
    ],
    gateCheckA: "I understand no on-site settlement happens — all exchange is settled off-site in chat.",
    gateCheckB: "I accept the exchange terms and the indicative-only disclaimer.",
    generate: "Generate trade reference",
    reference: "Your trade reference",
    handoffHint: "Send this summary to our verified handle — it is copied to your clipboard when you tap a chat button.",
    whatsapp: "WhatsApp",
    messenger: "Messenger",
    instagram: "Instagram DM",
    copySummary: "Copy summary",
    copied: "Copied ✓",
    complianceNote: FX_COMPLIANCE.note,
  },
  bn: {
    title: "লাইভ আন্দাজনিক রেট",
    disclaimer: "শুধুমাত্র আন্দাজনিক — চূড়ান্ত রেট চ্যাটে নিশ্চিত করা হয়।",
    stale: "লাইভ ফিড পাওয়া যাচ্ছে না — ক্যাটালগের লক করা রেট দেখানো হচ্ছে। এখন শুধু INR → BDT করিডোর পাওয়া যাচ্ছে।",
    updated: "আপডেট",
    amount: "আপনি পাঠাবেন",
    receive: "আপনি পাবেন",
    securityTier: "সিকিউরিটি প্রিভিউ",
    tierNotes: {
      Standard: "চ্যাটে সাধারণ পরিচয় যাচাই।",
      Enhanced: "সেটেলমেন্টের আগে নাম-মিল + ফোন যাচাই।",
      "High-Value": "লাইভ ভিডিও/আইডি যাচাই; সেটেলমেন্ট কিস্তিতে ভাগ হতে পারে।",
    } as Record<SecurityTier, string>,
    gateTitle: "চ্যাট খোলার আগে",
    gateIntro: "তিনটি বিষয় জেনে নিন — তারপর চ্যাট বাটন চালু হবে।",
    gateRules: [
      "এই ওয়েবসাইটে কোনো টাকা লেনদেন হয় না। প্রতিটি এক্সচেঞ্জ চ্যাটে, পরিকল্পনা ঠিক হওয়ার পরে সেটেল হয়।",
      "শুধুমাত্র যাচাই করা Runemark হ্যান্ডেলের সাথে চ্যাট করুন। কিছু পাঠানোর আগে হ্যান্ডেলের বানান মিলিয়ে নিন।",
      "রেট আন্দাজনিক। চূড়ান্ত রেট চ্যাটে নিশ্চিত করার মুহূর্তে লক হয়।",
    ],
    gateCheckA: "আমি বুঝেছি — সাইটে কোনো সেটেলমেন্ট হয় না, সব এক্সচেঞ্জ চ্যাটে সেটেল হয়।",
    gateCheckB: "আমি এক্সচেঞ্জ শর্তাবলী ও আন্দাজনিক রেট সংক্রান্ত সতর্কতা মেনে নিচ্ছি।",
    generate: "ট্রেড রেফারেন্স তৈরি করুন",
    reference: "আপনার ট্রেড রেফারেন্স",
    handoffHint: "যাচাই করা হ্যান্ডেলে এই সারসংক্ষেপ পাঠান — চ্যাট বাটনে ট্যাপ করলে এটি ক্লিপবোর্ডে কপি হয়ে যাবে।",
    whatsapp: "হোয়াটসঅ্যাপ",
    messenger: "মেসেঞ্জার",
    instagram: "ইনস্টাগ্রাম DM",
    copySummary: "সারসংক্ষেপ কপি",
    copied: "কপি হয়েছে ✓",
    complianceNote: "Runemark Exchange একটি তথ্যমূলক কোট বোর্ড ও চ্যাট হ্যান্ডঅফ রাউটার — এই ওয়েবসাইটে কোনো টাকা সংগ্রহ, সংরক্ষণ বা সেটেল করা হয় না।",
  },
} as const;

const boardFont = (lang: Lang) => (lang === "bn" ? "font-[family-name:var(--font-hind)]" : "");

export default function FxBoard() {
  const [lang, setLang] = useState<Lang>("en");
  const [payload, setPayload] = useState<FxRatesPayload | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [source, setSource] = useState("INR");
  const [target, setTarget] = useState("BDT");
  const [amount, setAmount] = useState("1000");
  const [gateA, setGateA] = useState(false);
  const [gateB, setGateB] = useState(false);
  const [reference, setReference] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let alive = true;
    fetch("/api/fx-rates")
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error("fx"))))
      .then((data: FxRatesPayload) => {
        if (alive) setPayload(data);
      })
      .catch(() => {
        if (alive) setLoadError(true);
      });
    return () => {
      alive = false;
    };
  }, []);

  const t = COPY[lang];
  const rates = payload?.rates;
  const numericAmount = Number(amount.replace(/[^0-9.]/g, "")) || 0;
  const valid = numericAmount > 0 && rates && rates[source] > 0 && rates[target] > 0;

  const converted = valid ? convert(numericAmount, source, target, rates!) : 0;
  const usd = valid ? toUsd(numericAmount, source, rates!) : 0;
  const tier = getSecurityTier(usd);
  const badge = corridorBadge(source, target);

  const currencyOptions = useMemo(
    () => (rates ? Object.keys(rates).sort() : []),
    [rates],
  );

  const updatedAtLabel = useMemo(() => {
    if (!payload) return "";
    return new Date(payload.updatedAt).toLocaleString("en-GB", {
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "UTC",
    }) + " UTC";
  }, [payload]);

  const summary = useMemo(() => {
    if (!payload || !reference) return "";
    return buildTradeSummary({
      reference,
      amount: numericAmount,
      source,
      target,
      indicativeRate: converted > 0 ? converted / numericAmount : 0,
      receiveAmount: converted,
      tier,
      updatedAt: updatedAtLabel.replace(" UTC", ""),
    });
  }, [payload, reference, numericAmount, source, target, converted, tier, updatedAtLabel]);

  const gateComplete = gateA && gateB;

  const copySummary = async () => {
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable — the reference is still on screen */
    }
  };

  const openChat = (url: string) => {
    if (navigator.clipboard) navigator.clipboard.writeText(summary).catch(() => {});
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className={cn("border border-[#24242C] bg-[#141419]", boardFont(lang))}>
      {/* ─── Terminal masthead: live pulse, title, stamp, badge, lang ─── */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#24242C] px-6 py-5 md:px-8">
        <div className="flex items-center gap-3">
          <span aria-hidden="true" className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF5722] opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FF5722]" />
          </span>
          <h2 className="font-display text-2xl font-semibold text-[#F8FAFC]">
            {t.title}
          </h2>
        </div>
        <div className="flex items-center gap-3">
          {/* Corridor badge */}
          <span
            className={cn(
              "border px-2 py-1 font-chrome text-[11px] font-bold",
              badge === "ACTIVE CORRIDOR"
                ? "border-[#FF5722] text-[#FF5722]"
                : "border-[#3A3A46] text-[#94A3B8]",
            )}
          >
            {badge}
          </span>
          {/* EN | বাংলা toggle */}
          <div
            role="group"
            aria-label="Language"
            className="flex overflow-hidden border border-[#3A3A46]"
          >
            {(["en", "bn"] as Lang[]).map((l) => (
              <button
                key={l}
                type="button"
                aria-pressed={lang === l}
                onClick={() => setLang(l)}
                className={cn(
                  "px-3 py-1.5 font-chrome text-[12px] font-bold transition-colors duration-150",
                  lang === l
                    ? "bg-[#F8FAFC] text-[#0A0A0D]"
                    : "bg-transparent text-[#94A3B8] hover:text-[#F8FAFC]",
                  l === "bn" && boardFont("bn"),
                )}
              >
                {l === "en" ? "EN" : "বাংলা"}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ─── Stale / error notice ─── */}
      {payload?.stale ? (
        <p className="border-b border-[#24242C] px-6 py-3 font-chrome text-[12px] text-[#FF5722]">
          {t.stale}
        </p>
      ) : null}
      {loadError ? (
        <p className="border-b border-[#24242C] px-6 py-3 font-chrome text-[12px] text-[#FF5722]">
          {t.stale}
        </p>
      ) : null}

      {/* ─── Calculator ─── */}
      <div className="grid gap-px border-b border-[#24242C] bg-[#24242C] sm:grid-cols-2">
        {/* You send */}
        <div className="bg-[#141419] px-6 py-8 md:px-10">
          <label
            htmlFor="fx-amount"
            className="font-chrome text-[13px] text-[#94A3B8]"
          >
            {t.amount}
          </label>
          <div className="mt-3 flex items-center gap-3">
            <input
              id="fx-amount"
              type="text"
              inputMode="decimal"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0"
              className="w-full border-b border-[#24242C] bg-transparent pb-2 font-chrome text-[clamp(2rem,1.6rem+1.6vw,3.25rem)] font-semibold tabular-nums text-[#F8FAFC] placeholder:text-[#3A3A46] transition-colors duration-150 focus:border-[#FF5722] focus:outline-none"
            />
            <CurrencySelect
              value={source}
              options={currencyOptions}
              onChange={(v) => {
                setSource(v);
                if (v === target) setTarget(source);
              }}
              label="Source currency"
            />
          </div>
        </div>
        {/* You receive */}
        <div className="bg-[#141419] px-6 py-8 md:px-10">
          <p className="font-chrome text-[13px] text-[#94A3B8]">{t.receive}</p>
          <div className="mt-3 flex items-center gap-3">
            <p
              aria-live="polite"
              className={cn(
                "w-full truncate border-b border-[#24242C] pb-2 font-chrome text-[clamp(2rem,1.6rem+1.6vw,3.25rem)] font-semibold tabular-nums",
                valid ? "text-[#F8FAFC]" : "text-[#3A3A46]",
              )}
            >
              {valid
                ? converted.toLocaleString("en-IN", {
                    maximumFractionDigits: 2,
                  })
                : "0"}
            </p>
            <CurrencySelect
              value={target}
              options={currencyOptions}
              onChange={(v) => {
                setTarget(v);
                if (v === source) setSource(target);
              }}
              label="Target currency"
            />
          </div>
        </div>
      </div>

      {/* ─── Rate feature line ─── */}
      <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[#24242C] px-6 py-5 md:px-10">
        <p className="font-chrome text-2xl font-semibold tabular-nums text-[#F8FAFC]">
          {valid && rates ? (
            <>
              1 {source} <span className="text-[#FF5722]">=</span>{" "}
              {convert(1, source, target, rates).toFixed(4)} {target}
            </>
          ) : (
            "—"
          )}
        </p>
        <p className="font-chrome text-[12px] text-[#94A3B8]">{t.disclaimer}</p>
      </div>

      {/* ─── Security tier preview ─── */}
      <div className="border-b border-[#24242C] px-6 py-5">
        <p className="font-chrome text-[12px] text-[#94A3B8]">{t.securityTier}</p>
        <div className="mt-3 grid gap-px border border-[#24242C] bg-[#24242C] md:grid-cols-3">
          {(["Standard", "Enhanced", "High-Value"] as const).map((tierName) => (
            <div
              key={tierName}
              className={cn(
                "bg-[#141419] px-4 py-3.5",
                tierName === tier && "bg-[#0A0A0D]",
              )}
              style={
                tierName === tier
                  ? { outline: "1px solid #FF5722", outlineOffset: "-1px" }
                  : undefined
              }
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={cn(
                    "font-chrome text-[13px] font-bold",
                    tierName === tier ? "text-[#FF5722]" : "text-[#94A3B8]",
                  )}
                >
                  {tierName}
                </span>
                {tierName === tier ? (
                  <span aria-hidden="true" className="h-1.5 w-1.5 bg-[#FF5722]" />
                ) : null}
              </div>
              <p
                className={cn(
                  "mt-1.5 text-[13px] leading-relaxed text-[#94A3B8]",
                  boardFont(lang),
                )}
              >
                {t.tierNotes[tierName]}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ─── Terms gate ─── */}
      <div className="border-b border-[#24242C] px-6 py-5">
        <h3 className="font-display text-lg font-semibold text-[#F8FAFC]">
          {t.gateTitle}
        </h3>
        <p className="mt-1 text-sm text-[#94A3B8]">{t.gateIntro}</p>
        <ul className="mt-4 space-y-2">
          {t.gateRules.map((rule, i) => (
            <li key={rule} className="flex gap-3 text-sm leading-relaxed text-[#94A3B8]">
              <span className="font-chrome text-[12px] font-bold text-[#FF5722]">
                {String(i + 1).padStart(2, "0")}
              </span>
              {rule}
            </li>
          ))}
        </ul>

        <div className="mt-5 space-y-3">
          <GateCheck
            checked={gateA}
            onChange={setGateA}
            label={t.gateCheckA}
            fontClass={boardFont(lang)}
          />
          <GateCheck
            checked={gateB}
            onChange={setGateB}
            label={t.gateCheckB}
            fontClass={boardFont(lang)}
          />
        </div>

        {!reference ? (
          <button
            type="button"
            disabled={!gateComplete}
            onClick={() => setReference(generateFxReference())}
            className={cn(
              "mt-5 inline-flex h-11 items-center justify-center rounded-[4px] bg-[#FF5722] px-6 font-chrome text-[14px] font-bold text-white transition-colors duration-150 hover:bg-[#E4501C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A3A46]",
              !gateComplete && "cursor-not-allowed opacity-40",
            )}
          >
            {t.generate}
          </button>
        ) : null}
      </div>

      {/* ─── Trade ticket + social handoff ─── */}
      {reference ? (
        <div className="px-6 py-6 md:px-8">
          <div className="border border-[#3A3A46] bg-[#0A0A0D]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#24242C] px-5 py-4">
              <div>
                <p className="font-chrome text-[11px] text-[#94A3B8]">
                  {t.reference}
                </p>
                <p className="mt-1 font-chrome text-2xl font-bold tabular-nums text-[#FF5722]">
                  {reference}
                </p>
              </div>
              <span className="border border-[#FF5722] px-2 py-1 font-chrome text-[11px] font-bold text-[#FF5722]">
                {badge}
              </span>
            </div>

            <dl className="font-chrome text-[13px]">
              {(
                [
                  ["Pair", `${numericAmount.toLocaleString("en-IN")} ${source} → ${target}`],
                  [
                    "Indicative rate",
                    rates
                      ? `1 ${source} = ${convert(1, source, target, rates).toFixed(4)} ${target}`
                      : "—",
                  ],
                  [
                    "Est. receive",
                    converted.toLocaleString("en-IN", { maximumFractionDigits: 2 }) + " " + target,
                  ],
                  ["Security tier", tier],
                ] as [string, string][]
              ).map(([term, value], i, arr) => (
                <div
                  key={term}
                  className={cn(
                    "flex items-center justify-between gap-4 px-5 py-3",
                    i < arr.length - 1 && "border-b border-[#24242C]",
                  )}
                >
                  <dt className="text-[#94A3B8]">{term}</dt>
                  <dd className="tabular-nums text-[#F8FAFC]">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {[
              { label: t.whatsapp, href: `https://wa.me/${FX_HANDOFF.whatsappNumber}?text=${encodeURIComponent(summary)}`, variant: "primary" as const },
              { label: t.messenger, href: `https://m.me/${FX_HANDOFF.messengerUsername}` },
              { label: t.instagram, href: `https://ig.me/m/${FX_HANDOFF.instagramUsername}` },
            ].map(({ label, href, variant }) => (
              <button
                key={label}
                type="button"
                onClick={() => openChat(href)}
                className={cn(
                  "inline-flex h-10 items-center rounded-[4px] px-5 font-chrome text-[13px] font-bold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A3A46]",
                  variant === "primary"
                    ? "bg-[#FF5722] text-white hover:bg-[#E4501C]"
                    : "border border-[#3A3A46] text-white hover:border-[#FF5722]",
                )}
              >
                {label}
              </button>
            ))}
            <button
              type="button"
              onClick={copySummary}
              className="inline-flex h-10 items-center rounded-[4px] border border-[#3A3A46] px-5 font-chrome text-[13px] font-bold text-white transition-colors duration-150 hover:border-[#FF5722] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A3A46]"
            >
              {copied ? t.copied : t.copySummary}
            </button>
          </div>
          <p className={cn("mt-3 text-[13px] leading-relaxed text-[#94A3B8]", boardFont(lang))}>
            {t.handoffHint}
          </p>
        </div>
      ) : null}
    </div>
  );
}

/* ─── Gate checkbox ─── */
function GateCheck({
  checked,
  onChange,
  label,
  fontClass,
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  fontClass: string;
}) {
  return (
    <label className={cn("flex cursor-pointer items-start gap-3", fontClass)}>
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-0.5 h-4 w-4 shrink-0 appearance-none border border-[#3A3A46] bg-[#0A0A0D] transition-colors duration-150 checked:border-[#FF5722] checked:bg-[#FF5722] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A3A46]"
      />
      <span className="text-sm leading-relaxed text-[#94A3B8]">{label}</span>
    </label>
  );
}
