"use client";

import { motion } from "framer-motion";
import { Clock, Sparkles } from "lucide-react";
import { GlowCard } from "@/components/ui/GlowCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ShimmerButton } from "@/components/ui/ShimmerButton";
import { dmHref } from "@/lib/config";
import { TREATMENTS } from "@/lib/treatments";

function formatDuration(min: number) {
  if (min < 60) return `${min} min`;
  const h = Math.floor(min / 60);
  const rest = min % 60;
  return rest === 0 ? `${h} h` : `${h} h ${rest} min`;
}

export function Treatments() {
  return (
    <section
      id="treatments"
      className="relative overflow-hidden bg-nude-radial py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Behandlingar & priser i Ängelholm"
          title={
            <>
              Skapad för dina <span className="italic">händer</span>
            </>
          }
          description="Gelénaglar, förlängning, nail art, ombré, french och gellack — alltid med högkvalitativa material och anpassat efter dina önskemål. Priser från, slutpris diskuteras vid bokning."
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TREATMENTS.map((t, i) => (
            <GlowCard key={t.slug} delay={i * 0.06}>
              <div className="flex h-full flex-col">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="font-display text-2xl text-ink">{t.name}</h3>
                  {t.featured ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-rose-soft px-2.5 py-1 text-[0.6rem] uppercase tracking-[0.22em] text-rose-deep">
                      <Sparkles size={10} strokeWidth={1.6} />
                      Populär
                    </span>
                  ) : null}
                </div>

                <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                  {t.description}
                </p>

                <div className="mt-6 flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-ink-soft">
                  <Clock size={12} strokeWidth={1.6} />
                  {formatDuration(t.durationMin)}
                </div>

                <div className="mt-6 flex items-end justify-between border-t border-nude-200/70 pt-5">
                  <div>
                    <p className="text-[0.65rem] uppercase tracking-[0.28em] text-ink-soft">
                      Från
                    </p>
                    <p className="font-display text-3xl text-ink">
                      {t.priceFrom}
                      <span className="ml-1 text-sm text-ink-soft">kr</span>
                    </p>
                  </div>
                </div>
              </div>
            </GlowCard>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="mt-14 flex flex-col items-center gap-4"
        >
          <p className="text-sm text-ink-soft">
            Saknar du något? Skriv till mig så hittar vi rätt behandling.
          </p>
          <ShimmerButton href={dmHref()} tone="rose" external>
            Skriv till Lisa
          </ShimmerButton>
        </motion.div>
      </div>
    </section>
  );
}
