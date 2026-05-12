"use client";

import { motion } from "framer-motion";
import { ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { IconInstagram } from "@/components/ui/IconInstagram";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  ADDRESS,
  CONTACT,
  OPENING_HOURS,
  SOCIAL,
  instagramHref,
  mapsHref,
  telHref,
  tiktokHref,
} from "@/lib/config";

export function Contact() {
  const tiktok = tiktokHref();
  return (
    <section id="contact" className="relative overflow-hidden py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Hitta nagelsalongen i Ängelholm"
          title={
            <>
              Välkommen till <span className="italic">salongen</span>
            </>
          }
          description={`${ADDRESS.street}, ${ADDRESS.city}. Centralt belägen — gångavstånd från Ängelholms station med gratisparkering inom kvarteret.`}
        />

        <div className="mt-14 grid gap-8 md:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8 }}
            className="md:col-span-5"
          >
            <div className="rounded-[var(--radius-lg)] bg-glass p-7 ring-chrome">
              <p className="text-[0.7rem] uppercase tracking-[0.28em] text-rose-deep">
                Kontakt
              </p>
              <ul className="mt-4 space-y-4 text-sm text-ink-soft">
                <li>
                  <a
                    href={mapsHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start gap-3 hover:text-ink"
                  >
                    <MapPin size={16} strokeWidth={1.5} className="mt-0.5 text-rose-deep" />
                    <span>
                      {ADDRESS.street}
                      <br />
                      {ADDRESS.postalCode} {ADDRESS.city}
                    </span>
                  </a>
                </li>
                <li>
                  <a href={telHref()} className="flex items-center gap-3 hover:text-ink">
                    <Phone size={16} strokeWidth={1.5} className="text-rose-deep" />
                    {CONTACT.phoneDisplay}
                  </a>
                </li>
                {CONTACT.email ? (
                  <li>
                    <a
                      href={`mailto:${CONTACT.email}`}
                      className="flex items-center gap-3 hover:text-ink"
                    >
                      <Mail size={16} strokeWidth={1.5} className="text-rose-deep" />
                      {CONTACT.email}
                    </a>
                  </li>
                ) : null}
              </ul>

              <p className="mt-8 text-[0.7rem] uppercase tracking-[0.28em] text-rose-deep">
                Följ
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={instagramHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-bone px-4 py-2 text-xs uppercase tracking-[0.22em] text-ink ring-chrome"
                >
                  <IconInstagram size={14} strokeWidth={1.5} />@{SOCIAL.instagram}
                </a>
                {tiktok ? (
                  <a
                    href={tiktok}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-bone px-4 py-2 text-xs uppercase tracking-[0.22em] text-ink ring-chrome"
                  >
                    TikTok @{SOCIAL.tiktok}
                  </a>
                ) : null}
              </div>
            </div>

            <div className="mt-6 rounded-[var(--radius-lg)] bg-glass p-7 ring-chrome">
              <p className="text-[0.7rem] uppercase tracking-[0.28em] text-rose-deep">
                Öppettider
              </p>
              <ul className="mt-4 grid grid-cols-1 gap-1.5 text-sm">
                {OPENING_HOURS.map((d) => (
                  <li
                    key={d.day}
                    className="flex items-center justify-between border-b border-nude-200/60 py-1.5 last:border-0"
                  >
                    <span className="text-ink-soft">{d.day}</span>
                    <span className="font-medium text-ink">
                      {d.hours === "closed" ? "Stängt" : d.hours}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          <motion.a
            href={mapsHref()}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="group relative block aspect-[5/6] overflow-hidden rounded-[var(--radius-lg)] ring-chrome md:col-span-7 md:aspect-auto"
            aria-label="Öppna i Google Maps"
          >
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(60% 50% at 30% 30%, #faf2ea, transparent 60%), linear-gradient(160deg, #f3e7dc 0%, #e0c9b5 60%, #cdb29c 100%)",
              }}
            />

            <svg
              aria-hidden
              viewBox="0 0 400 400"
              className="absolute inset-0 h-full w-full opacity-60"
            >
              <defs>
                <pattern
                  id="grid"
                  width="40"
                  height="40"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 40 0 L 0 0 0 40"
                    fill="none"
                    stroke="rgba(255,255,255,0.35)"
                    strokeWidth="1"
                  />
                </pattern>
              </defs>
              <rect width="400" height="400" fill="url(#grid)" />
              <path
                d="M0 240 Q 100 220 200 250 T 400 240"
                stroke="rgba(255,255,255,0.6)"
                strokeWidth="2"
                fill="none"
              />
              <path
                d="M120 0 Q 140 200 80 400"
                stroke="rgba(255,255,255,0.45)"
                strokeWidth="2"
                fill="none"
              />
            </svg>

            <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
              <div className="rounded-full bg-rose-deep p-3 shadow-[0_18px_36px_-12px_rgba(201,138,142,0.7)]">
                <MapPin size={20} strokeWidth={1.6} className="text-white" />
              </div>
              <p className="mt-4 font-display text-2xl text-ink">
                {ADDRESS.street}
              </p>
              <p className="text-sm text-ink-soft">
                {ADDRESS.postalCode} {ADDRESS.city}
              </p>
              <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-glass px-4 py-2 text-[0.7rem] uppercase tracking-[0.28em] text-ink transition-transform group-hover:-translate-y-0.5">
                Öppna i Google Maps
                <ExternalLink size={12} strokeWidth={1.6} />
              </span>
            </div>
          </motion.a>
        </div>
      </div>
    </section>
  );
}
