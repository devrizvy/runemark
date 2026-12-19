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
    <section id="tech" data-reveal className="border-b border-[#24242C] bg-[#0A0A0D]">
      <div data-reveal className="mx-auto max-w-7xl px-4 pb-20 pt-20 md:px-6">
        {/* ─── Section Header ─── */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 className="font-display text-[clamp(2.25rem,1.6rem+2vw,3rem)] font-semibold leading-[1.1] [text-wrap:balance] text-[#F8FAFC]">
            Hardware essentials,{" "}
            <span className="text-[#FF5722]">dropping soon.</span>
          </h2>
          <Link
            href="/tech"
            className="inline-flex h-10 shrink-0 items-center border border-[#3A3A46] px-5 font-chrome text-[14px] font-bold uppercase text-[#F8FAFC] transition-colors duration-150 hover:border-[#FF5722] hover:bg-[#FF5722] hover:text-[#0A0A0D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A3A46]"
          >
            GET NOTIFIED
          </Link>
        </div>

        {/* ─── Teaser grid ─── */}
        <div className="mt-10 grid grid-cols-1 gap-px border border-[#24242C] bg-[#24242C] md:grid-cols-3">
          {TECH_TEASERS.map(({ index, name, note }) => (
            <article
              key={index}
              className="group flex min-h-[200px] flex-col justify-between bg-[#0A0A0D] p-6 transition-colors duration-150 hover:bg-[#141419]"
            >
              <div className="flex items-start justify-end gap-4">
                <span className="border border-[#24242C] px-2 py-0.5 font-chrome text-[14px] uppercase text-[#94A3B8]">
                  COMING SOON
                </span>
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold text-[#F8FAFC]">
                  {name}
                </h3>
                <p className="mt-2 font-chrome text-[14px] uppercase text-[#94A3B8]">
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
