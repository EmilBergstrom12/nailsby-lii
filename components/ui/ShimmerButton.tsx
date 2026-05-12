import Link from "next/link";
import { type ReactNode } from "react";

type Tone = "chrome" | "rose" | "ghost";

type Props = {
  href: string;
  children: ReactNode;
  tone?: Tone;
  icon?: ReactNode;
  external?: boolean;
  ariaLabel?: string;
  className?: string;
};

const toneStyles: Record<Tone, string> = {
  chrome:
    "text-ink bg-[linear-gradient(180deg,#ffffff_0%,#efeff3_45%,#c8c8cf_100%)] ring-chrome shimmer",
  rose:
    "text-white bg-[linear-gradient(135deg,#c98a8e_0%,#e8b4b8_100%)] shadow-[0_18px_36px_-18px_rgba(201,138,142,0.7)] shimmer",
  ghost:
    "text-ink bg-glass hover:bg-white/80",
};

export function ShimmerButton({
  href,
  children,
  tone = "chrome",
  icon,
  external = false,
  ariaLabel,
  className = "",
}: Props) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium tracking-wide uppercase transition-transform duration-300 hover:-translate-y-0.5 active:translate-y-0 ${toneStyles[tone]} ${className}`.trim();

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ariaLabel}
        className={classes}
      >
        {icon}
        <span>{children}</span>
      </a>
    );
  }

  if (href.startsWith("sms:") || href.startsWith("tel:") || href.startsWith("mailto:")) {
    return (
      <a href={href} aria-label={ariaLabel} className={classes}>
        {icon}
        <span>{children}</span>
      </a>
    );
  }

  return (
    <Link href={href} aria-label={ariaLabel} className={classes}>
      {icon}
      <span>{children}</span>
    </Link>
  );
}
