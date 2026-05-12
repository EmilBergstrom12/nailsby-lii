"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { IconInstagram } from "@/components/ui/IconInstagram";
import { SITE, instagramHref } from "@/lib/config";

const LINKS = [
  { href: "#about", label: "Om" },
  { href: "#treatments", label: "Behandlingar" },
  { href: "#gallery", label: "Galleri" },
  { href: "#reviews", label: "Recensioner" },
  { href: "#faq", label: "Vanliga frågor" },
  { href: "#contact", label: "Kontakt" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-glass shadow-[var(--shadow-soft)]" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <Link
          href="#top"
          className="font-display text-2xl tracking-tight text-ink"
        >
          {SITE.name}
        </Link>

        <ul className="hidden items-center gap-9 md:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-[0.78rem] uppercase tracking-[0.22em] text-ink-soft transition-colors hover:text-ink"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-4 md:flex">
          <a
            href={instagramHref()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="text-ink-soft transition-colors hover:text-rose-deep"
          >
            <IconInstagram size={20} strokeWidth={1.4} />
          </a>
          <a
            href="#booking"
            className="inline-flex items-center rounded-full bg-ink px-5 py-2.5 text-[0.72rem] font-medium uppercase tracking-[0.2em] text-bone transition-transform hover:-translate-y-0.5"
          >
            Boka tid
          </a>
        </div>

        <button
          aria-label={open ? "Stäng meny" : "Öppna meny"}
          onClick={() => setOpen((v) => !v)}
          className="rounded-full bg-glass p-2.5 text-ink md:hidden"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {open ? (
        <div className="bg-glass md:hidden">
          <ul className="flex flex-col gap-1 px-5 pb-6 pt-2">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-sm uppercase tracking-[0.22em] text-ink"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="pt-3">
              <a
                href="#booking"
                onClick={() => setOpen(false)}
                className="inline-flex w-full items-center justify-center rounded-full bg-ink px-5 py-3 text-xs uppercase tracking-[0.22em] text-bone"
              >
                Boka tid
              </a>
            </li>
          </ul>
        </div>
      ) : null}
    </header>
  );
}
