"use client";

import { motion } from "framer-motion";
import { MessageSquare, Phone, Sparkles } from "lucide-react";
import { ChromeText } from "@/components/ui/ChromeText";
import { IconInstagram } from "@/components/ui/IconInstagram";
import { ShimmerButton } from "@/components/ui/ShimmerButton";
import { CONTACT, SOCIAL, dmHref, smsHref, telHref } from "@/lib/config";

export function Booking() {
  return (
    <section id="booking" className="relative overflow-hidden py-24 md:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(70% 60% at 50% 30%, rgba(232,180,184,0.25), transparent 70%), radial-gradient(60% 60% at 20% 80%, rgba(184,155,134,0.18), transparent 70%)",
        }}
      />

      <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="inline-flex items-center gap-2 rounded-full bg-glass px-4 py-1.5 text-[0.7rem] uppercase tracking-[0.32em] text-rose-deep ring-chrome"
        >
          <Sparkles size={12} strokeWidth={1.4} />
          Boka din tid
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 font-display text-4xl leading-[1.05] text-ink sm:text-5xl md:text-6xl"
        >
          Redo för naglar
          <br />
          som <ChromeText as="span" className="italic font-display">vänder blickar</ChromeText>?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg"
        >
          Skicka ett meddelande på Instagram, ett SMS eller ring direkt. Jag
          svarar oftast samma dag och vi hittar en tid som passar.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="mt-10 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center"
        >
          <ShimmerButton
            href={dmHref()}
            tone="rose"
            external
            icon={<IconInstagram size={16} strokeWidth={1.5} />}
          >
            DM på Instagram
          </ShimmerButton>
          <ShimmerButton
            href={smsHref()}
            tone="chrome"
            icon={<MessageSquare size={16} strokeWidth={1.5} />}
          >
            Skicka SMS
          </ShimmerButton>
          <ShimmerButton
            href={telHref()}
            tone="ghost"
            icon={<Phone size={16} strokeWidth={1.5} />}
          >
            Ring direkt
          </ShimmerButton>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, delay: 0.35 }}
          className="mt-8 text-sm text-ink-soft"
        >
          @{SOCIAL.instagram} · {CONTACT.phoneDisplay}
        </motion.p>
      </div>
    </section>
  );
}
