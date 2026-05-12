"use client";

import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { MessageSquare, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ChromeText } from "@/components/ui/ChromeText";
import { IconInstagram } from "@/components/ui/IconInstagram";
import { ShimmerButton } from "@/components/ui/ShimmerButton";
import { SITE, dmHref, smsHref } from "@/lib/config";

const SLIDES: { gradient: string; accent: string }[] = [
  {
    gradient:
      "radial-gradient(80% 60% at 20% 20%, #f6dcde 0%, transparent 60%), radial-gradient(70% 60% at 85% 80%, #efeff3 0%, transparent 65%), linear-gradient(160deg, #faf7f2 0%, #f3e7dc 100%)",
    accent: "rgba(232,180,184,0.6)",
  },
  {
    gradient:
      "radial-gradient(70% 60% at 70% 30%, #efeff3 0%, transparent 60%), radial-gradient(60% 50% at 20% 80%, #f6dcde 0%, transparent 65%), linear-gradient(180deg, #faf2ea 0%, #ead4c2 100%)",
    accent: "rgba(184,155,134,0.55)",
  },
  {
    gradient:
      "radial-gradient(60% 60% at 50% 30%, #ffffff 0%, transparent 60%), radial-gradient(70% 60% at 80% 90%, #e8b4b8 0%, transparent 60%), linear-gradient(180deg, #f3e7dc 0%, #c98a8e 100%)",
    accent: "rgba(255,255,255,0.7)",
  },
];

export function Hero() {
  const [index, setIndex] = useState(0);
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  useEffect(() => {
    const t = setInterval(() => {
      setIndex((i) => (i + 1) % SLIDES.length);
    }, 5500);
    return () => clearInterval(t);
  }, []);

  return (
    <section
      ref={ref}
      id="top"
      className="relative isolate min-h-[100svh] overflow-hidden"
    >
      <AnimatePresence mode="sync">
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 -z-20"
          style={{ background: SLIDES[index].gradient }}
        />
      </AnimatePresence>

      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(closest-side at 50% 0%, rgba(255,255,255,0.7), transparent 60%)",
        }}
      />

      <motion.div
        aria-hidden
        style={{ y }}
        className="pointer-events-none absolute -bottom-32 left-1/2 -z-10 h-[60vh] w-[120vw] -translate-x-1/2 rounded-[50%] blur-3xl opacity-60"
      >
        <div
          className="h-full w-full"
          style={{
            background:
              "radial-gradient(50% 50% at 50% 50%, rgba(232,180,184,0.45), transparent 70%)",
          }}
        />
      </motion.div>

      <div className="relative mx-auto flex min-h-[100svh] max-w-6xl flex-col items-center justify-center px-5 pb-24 pt-32 text-center sm:px-8">
        <motion.div
          style={{ opacity }}
          className="flex flex-col items-center"
        >
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="inline-flex items-center gap-2 rounded-full bg-glass px-4 py-1.5 text-[0.7rem] uppercase tracking-[0.32em] text-ink-soft ring-chrome"
          >
            <Sparkles size={12} strokeWidth={1.4} />
            {SITE.ownerTitle} · {SITE.city}
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 font-display text-[2.85rem] leading-[1.02] text-ink sm:text-6xl md:text-7xl lg:text-[5.5rem]"
          >
            Naglar i {SITE.city}
            <br />
            med <ChromeText as="span" className="italic font-display">perfektion</ChromeText>
            <br />
            i varje detalj
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.45 }}
            className="mt-7 max-w-md text-base leading-relaxed text-ink-soft sm:text-lg"
          >
            NailsBy.Lii är nagelsalongen i hjärtat av {SITE.city} där{" "}
            {SITE.ownerName} — certifierad nagelterapeut — skapar
            skräddarsydda gelénaglar, förlängning och nail art.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.65 }}
            className="mt-10 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center"
          >
            <ShimmerButton
              href={dmHref()}
              tone="rose"
              external
              icon={<IconInstagram size={16} strokeWidth={1.5} />}
              ariaLabel="Boka via Instagram DM"
            >
              Boka via DM
            </ShimmerButton>
            <ShimmerButton
              href={smsHref()}
              tone="chrome"
              icon={<MessageSquare size={16} strokeWidth={1.5} />}
              ariaLabel="Boka via SMS"
            >
              Skicka SMS
            </ShimmerButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 1 }}
            className="mt-16 flex items-center gap-3 text-[0.7rem] uppercase tracking-[0.32em] text-ink-soft"
          >
            <span className="h-px w-10 bg-nude-400/60" />
            Scrolla
            <span className="h-px w-10 bg-nude-400/60" />
          </motion.div>
        </motion.div>
      </div>

      <div className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 gap-2">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            aria-label={`Visa bakgrund ${i + 1}`}
            className={`h-1.5 rounded-full transition-all duration-500 ${
              i === index ? "w-8 bg-ink" : "w-3 bg-ink/30"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
