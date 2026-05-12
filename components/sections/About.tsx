"use client";

import { motion } from "framer-motion";
import { Award, HeartHandshake, Shield, Sparkles } from "lucide-react";
import { SITE } from "@/lib/config";

const PILLARS = [
  {
    icon: Award,
    title: "Certifierad",
    text: "Utbildad nagelterapeut med fokus på kvalitet och hantverk.",
  },
  {
    icon: Shield,
    title: "Hygien först",
    text: "Sterila verktyg och noggranna rutiner — alltid.",
  },
  {
    icon: Sparkles,
    title: "Skräddarsytt",
    text: "Varje set designas efter dina händer och din stil.",
  },
  {
    icon: HeartHandshake,
    title: "Personligt",
    text: "Lugn, varm atmosfär där du får full uppmärksamhet.",
  },
];

export function About() {
  return (
    <section id="about" className="relative overflow-hidden py-24 md:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(60% 60% at 80% 30%, rgba(232,180,184,0.18), transparent 70%)",
        }}
      />
      <div className="mx-auto grid max-w-6xl gap-16 px-5 sm:px-8 md:grid-cols-12 md:gap-12">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative md:col-span-5"
        >
          <div
            className="aspect-[4/5] w-full overflow-hidden rounded-[var(--radius-xl)] ring-chrome"
            style={{
              background:
                "radial-gradient(60% 50% at 30% 20%, #ffffff, transparent 60%), linear-gradient(160deg, #f3e7dc 0%, #e0c9b5 55%, #c98a8e 100%)",
            }}
          >
            <div className="flex h-full w-full items-end p-8">
              <p className="font-display text-3xl text-ink/70">
                {SITE.ownerName}
                <br />
                <span className="text-xl text-ink-soft">
                  {SITE.ownerTitle.toLowerCase()}
                </span>
              </p>
            </div>
          </div>

          <div
            aria-hidden
            className="absolute -bottom-6 -right-6 hidden h-32 w-32 rounded-full bg-glass ring-chrome md:flex md:items-center md:justify-center"
          >
            <span className="font-display text-2xl text-rose-deep">Lii</span>
          </div>
        </motion.div>

        <div className="md:col-span-7">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="text-[0.7rem] uppercase tracking-[0.32em] text-rose-deep"
          >
            Om NailsBy.Lii
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, delay: 0.05 }}
            className="mt-4 font-display text-4xl leading-[1.05] text-ink sm:text-5xl md:text-6xl"
          >
            Nagelsalong i {SITE.city}
            <br />
            med <span className="italic">hantverk</span> & detalj.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg"
          >
            Jag heter {SITE.ownerName.split(" ")[0]} — certifierad
            nagelterapeut, född och uppvuxen i {SITE.city}. NailsBy.Lii är
            min lilla nagelsalong där jag får göra det jag älskar mest:
            skapa unika nageldesigner med lugn, hantverk och mycket
            detalj. Hit kommer kunder från hela nordvästra Skåne — från
            Munka-Ljungby, Vejbystrand, Båstad och Höganäs — för
            gelénaglar, förlängning, nail art och gellack med personlig
            service.
          </motion.p>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {PILLARS.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className="flex items-start gap-4 rounded-[var(--radius-md)] bg-glass p-5 ring-chrome"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-bone text-rose-deep ring-chrome">
                  <p.icon size={16} strokeWidth={1.5} />
                </div>
                <div>
                  <p className="font-display text-lg text-ink">{p.title}</p>
                  <p className="mt-1 text-sm text-ink-soft">{p.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
