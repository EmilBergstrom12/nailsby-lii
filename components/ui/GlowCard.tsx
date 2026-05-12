"use client";

import { motion } from "framer-motion";
import { type ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

export function GlowCard({ children, className = "", delay = 0 }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay }}
      whileHover={{ y: -6 }}
      className={`group relative isolate rounded-[var(--radius-lg)] bg-glass p-7 transition-all duration-500 hover:shadow-[var(--shadow-lift)] glow-ring ${className}`}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-x-6 -top-6 -z-10 h-40 rounded-[inherit] opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(60% 60% at 50% 0%, rgba(232,180,184,0.35), transparent 70%)",
        }}
      />
      {children}
    </motion.div>
  );
}
