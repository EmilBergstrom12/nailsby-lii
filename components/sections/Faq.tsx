"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FAQ } from "@/lib/faq";

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="relative overflow-hidden py-24 md:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(60% 50% at 50% 0%, rgba(232,180,184,0.18), transparent 70%)",
        }}
      />

      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Vanliga frågor"
          title={
            <>
              Bra att veta innan <span className="italic">besöket</span>
            </>
          }
          description="Allt från bokning och pris till hur länge naglarna håller. Saknas något? Skriv på Instagram eller via SMS så svarar jag direkt."
        />

        <ul className="mt-14 space-y-3">
          {FAQ.map((item, i) => {
            const open = openIndex === i;
            return (
              <motion.li
                key={item.question}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.04 }}
                className="overflow-hidden rounded-[var(--radius-md)] bg-glass ring-chrome"
              >
                <button
                  onClick={() => setOpenIndex(open ? null : i)}
                  aria-expanded={open}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <h3 className="font-display text-lg text-ink sm:text-xl">
                    {item.question}
                  </h3>
                  <span
                    className={`shrink-0 rounded-full bg-bone p-2 text-rose-deep ring-chrome transition-transform duration-300 ${
                      open ? "rotate-180" : ""
                    }`}
                    aria-hidden
                  >
                    <ChevronDown size={14} strokeWidth={1.6} />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {open ? (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <p className="px-6 pb-6 text-sm leading-relaxed text-ink-soft sm:text-base">
                        {item.answer}
                      </p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
