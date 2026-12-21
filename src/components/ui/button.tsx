import Link from "next/link";

import { cn } from "@/lib/utils";

/* ─── Global button — rounded, normal case, white text ───
   The site-wide motion layer (hover step / press) applies automatically. */

export type ButtonVariant = "primary" | "outline" | "ghost";

const base =
  "rm-btn inline-flex items-center justify-center rounded-[4px] font-chrome font-bold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A3A46] disabled:cursor-not-allowed";

const variants: Record<ButtonVariant, string> = {
  primary: "h-11 bg-[#FF5722] px-6 text-white hover:bg-[#E4501C]",
  outline:
    "h-11 border border-[#3A3A46] bg-transparent px-6 text-white hover:border-[#FF5722]",
  ghost: "h-10 px-4 text-white hover:text-[#FF5722]",
};

export function Button({
  variant = "primary",
  className,
  type = "button",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
}) {
  return (
    <button
      type={type}
      className={cn("rounded-[4px] ", base, variants[variant], className)}
      {...props}
    />
  );
}

export function ButtonLink({
  variant = "primary",
  className,
  ...props
}: React.ComponentProps<typeof Link> & { variant?: ButtonVariant }) {
  return <Link className={cn("rounded-[4px] ", base, variants[variant], className)} {...props} />;
}
