import type { ReactNode } from "react";

import Link from "next/link";

type SectionPlaceholderProps = {
  /** Page heading (supports inline accent spans). */
  title: ReactNode;
  /** One-line description of what lands here. */
  body: string;
};

/** Shared shell for the storefront routes that are still being built. */
export default function SectionPlaceholder({
  title,
  body,
}: SectionPlaceholderProps) {
  return (
    <section className="border-b border-[#24242C]">
      <div className="mx-auto max-w-7xl px-4 py-24 md:px-6 md:py-32">
        <h1 className="max-w-2xl font-heading text-[clamp(2.25rem,1.6rem+2vw,3rem)] font-semibold text-[#F8FAFC] md:leading-[1.05]">
          {title}
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-[#94A3B8]">
          {body}
        </p>
        <Link
          href="/"
          className="mt-10 inline-block border border-[#24242C] px-6 py-3 font-mono text-[14px] font-medium uppercase text-[#F8FAFC] transition-colors duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] hover:border-[#3A3A46]"
        >
          Back to home
        </Link>
      </div>
    </section>
  );
}
