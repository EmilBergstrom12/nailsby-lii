"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StarRating } from "@/components/ui/StarRating";
import { REVIEWS } from "@/lib/reviews";

export function Reviews() {
  return (
    <section
      id="reviews"
      className="relative overflow-hidden bg-nude-radial py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Recensioner"
          title={
            <>
              Älskade av <span className="italic">kunderna</span>
            </>
          }
          description="Ett axplock av reaktioner från salongen — fler finns att läsa på Instagram."
        />

        <div className="mt-14 -mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-6 scrollbar-none sm:mx-0 sm:grid sm:snap-none sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-3">
          {REVIEWS.map((r, i) => (
            <motion.figure
              key={r.name + i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-[80vw] shrink-0 snap-center rounded-[var(--radius-lg)] bg-glass p-7 ring-chrome sm:w-auto sm:shrink"
            >
              <Quote
                size={28}
                strokeWidth={1}
                className="absolute -top-3 left-6 text-rose"
              />
              <StarRating rating={r.rating} />
              <blockquote className="mt-5 font-display text-xl leading-snug text-ink">
                “{r.quote}”
              </blockquote>
              <figcaption className="mt-6 flex items-center justify-between text-sm">
                <span className="font-medium text-ink">{r.name}</span>
                {r.treatment ? (
                  <span className="text-[0.7rem] uppercase tracking-[0.24em] text-ink-soft">
                    {r.treatment}
                  </span>
                ) : null}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
