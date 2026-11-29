import Link from "next/link";

type SectionPlaceholderProps = {
  /** Mono label above the heading. */
  label: string;
  /** Page heading. */
  title: string;
  /** One-line description of what lands here. */
  body: string;
};

/** Shared shell for the storefront routes that are still being built. */
export default function SectionPlaceholder({
  label,
  title,
  body,
}: SectionPlaceholderProps) {
  return (
    <section className="border-b border-[#24242C]">
      <div className="mx-auto max-w-7xl px-4 py-24 md:px-6 md:py-32">
        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.15em] text-[#94A3B8]">
          {label}
        </p>
        <h1 className="mt-6 max-w-2xl font-heading text-3xl font-semibold tracking-[-0.03em] text-[#F8FAFC] md:text-5xl md:leading-[1.05]">
          {title}
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-[#94A3B8]">
          {body}
        </p>
        <Link
          href="/"
          className="mt-10 inline-block border border-[#24242C] px-6 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.15em] text-[#F8FAFC] transition-colors duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] hover:border-[#3A3A46]"
        >
          Back to home
        </Link>
      </div>
    </section>
  );
}
