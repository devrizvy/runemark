import Link from "next/link";

/** Cross-links band under the OTT catalog: the other things Runemark does. */
export default function RelatedLinksSection() {
  return (
    <section id="related" data-reveal className="border-b border-[#24242C] bg-[#0A0A0D]">
      <div className="mx-auto max-w-7xl px-4 pb-24 pt-20 md:px-6">
        <h2 className="font-display text-[clamp(2.25rem,1.6rem+2vw,3rem)] font-semibold leading-[1.1] [text-wrap:balance] text-[#F8FAFC]">
          Beyond <span className="text-[#FF5722]">subscriptions.</span>
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-px border border-[#24242C] bg-[#24242C] md:grid-cols-3">
          {[
            {
              href: "/exchange",
              title: "Money exchange",
              body: "Fund your order at the live INR to BDT rate. No hidden spread, locked when you confirm.",
            },
            {
              href: "/combo",
              title: "Build a combo",
              body: "Mix any platforms into one bundle and pay for all of it in a single order.",
            },
            {
              href: "/tech",
              title: "Tech, dropping soon",
              body: "Hardware and creator gear, put through testing before each drop goes live.",
            },
          ].map(({ href, title, body }) => (
            <Link
              key={href}
              href={href}
              className="rounded-[4px] group relative flex min-h-[180px] flex-col justify-between bg-[#0A0A0D] p-6 transition-colors duration-150 hover:bg-[#141419] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#3A3A46]"
            >
              <div>
                <p className="font-display text-xl font-semibold text-[#F8FAFC]">
                  {title}
                </p>
                <p className="mt-3 font-chrome text-[14px] leading-relaxed text-[#94A3B8]">
                  {body}
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-2 self-start font-chrome text-[14px] font-bold  text-[#F8FAFC]">
                Open{" "}
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-120 group-hover:translate-x-1"
                >                </span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
