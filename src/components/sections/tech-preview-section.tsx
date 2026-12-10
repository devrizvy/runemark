import Link from 'next/link';

/** Teaser categories for the upcoming tech catalogue. */
const TECH_TEASERS = [
  { index: '01', name: 'Streaming Devices', note: 'Plug-and-play 4K boxes' },
  { index: '02', name: 'Audio & Accessories', note: 'Headphones · Remotes' },
  { index: '03', name: 'Creator Gear', note: 'Capture · Lighting' },
] as const;

/** Flat "Tech Soon" teaser section — placeholder until the catalogue launches. */
export default function TechPreviewSection() {
  return (
    <section id="tech" className="border-b border-[#24242C] bg-[#0A0A0D]">
      <div className="mx-auto max-w-7xl px-4 pb-20 pt-20 md:px-6 xl:pl-48">
        {/* ─── Section Header ─── */}
        <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#94A3B8]">
          <span className="text-[#FF5722]">04/</span> TECH SOON
        </p>
        <div className="mt-4 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 className="font-archivo text-3xl font-semibold tracking-[-0.03em] text-[#F8FAFC] md:text-4xl">
            Hardware essentials, dropping soon.
          </h2>
          <Link
            href="/tech"
            className="inline-flex h-11 shrink-0 items-center border border-[#3A3A46] px-6 font-mono text-[11px] font-bold uppercase tracking-[0.15em] text-[#F8FAFC] transition-colors duration-150 hover:border-[#FF5722] hover:bg-[#FF5722] hover:text-[#0A0A0D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A3A46]"
          >
            GET NOTIFIED →
          </Link>
        </div>

        {/* ─── Teaser grid ─── */}
        <div className="mt-10 grid grid-cols-1 gap-px border border-[#24242C] bg-[#24242C] md:grid-cols-3">
          {TECH_TEASERS.map(({ index, name, note }) => (
            <article
              key={index}
              className="group flex min-h-[200px] flex-col justify-between bg-[#0A0A0D] p-6 transition-colors duration-150 hover:bg-[#141419]"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="font-mono text-xs text-[#FF5722]">{index}</span>
                <span className="border border-[#24242C] px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.15em] text-[#94A3B8]">
                  COMING SOON
                </span>
              </div>
              <div>
                <h3 className="font-archivo text-xl font-semibold tracking-[-0.02em] text-[#F8FAFC]">
                  {name}
                </h3>
                <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.15em] text-[#94A3B8]">
                  {note}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
