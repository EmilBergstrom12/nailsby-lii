"use client";

import { motion } from "framer-motion";
import { type ReactNode } from "react";

type Props = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: Props) {
  const isCenter = align === "center";
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`max-w-2xl ${isCenter ? "mx-auto text-center" : "text-left"}`}
    >
      {eyebrow ? (
        <p
          className={`mb-4 text-[0.7rem] uppercase tracking-[0.32em] text-rose-deep ${
            isCenter ? "" : ""
          }`}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2 className="font-display text-4xl leading-[1.05] text-ink sm:text-5xl md:text-6xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-6 text-base text-ink-soft sm:text-lg">{description}</p>
      ) : null}
    </motion.div>
  );
}
