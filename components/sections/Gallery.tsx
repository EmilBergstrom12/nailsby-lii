"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GALLERY, type GalleryItem } from "@/lib/gallery";
import { SOCIAL, instagramHref } from "@/lib/config";

const ASPECT_CLASS: Record<GalleryItem["aspect"], string> = {
  portrait: "aspect-[4/5]",
  square: "aspect-square",
  landscape: "aspect-[5/4]",
  tall: "aspect-[3/4] sm:aspect-[2/3]",
};

function Tile({
  item,
  onOpen,
  index,
}: {
  item: GalleryItem;
  onOpen: () => void;
  index: number;
}) {
  return (
    <motion.button
      type="button"
      onClick={onOpen}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay: index * 0.04, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative isolate w-full overflow-hidden rounded-[var(--radius-lg)] ring-chrome ${ASPECT_CLASS[item.aspect]}`}
      aria-label={item.alt}
    >
      {item.src ? (
        <Image
          src={item.src}
          alt={item.alt}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
      ) : (
        <div
          className="h-full w-full transition-transform duration-700 group-hover:scale-110"
          style={{ background: item.gradient }}
        />
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4 text-left opacity-0 transition-all duration-500 group-hover:opacity-100">
        <span className="font-display text-lg leading-tight text-white drop-shadow">
          {item.label ?? item.alt}
        </span>
        <span className="rounded-full bg-glass p-1.5">
          <ExternalLink size={12} strokeWidth={1.6} />
        </span>
      </div>

      {!item.src ? (
        <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-glass px-2.5 py-1 text-[0.6rem] uppercase tracking-[0.24em] text-ink-soft">
          {item.label}
        </span>
      ) : null}
    </motion.button>
  );
}

export function Gallery() {
  const [active, setActive] = useState<GalleryItem | null>(null);

  const close = useCallback(() => setActive(null), []);

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [active, close]);

  return (
    <section id="gallery" className="relative overflow-hidden py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Galleri"
          title={
            <>
              Senaste <span className="italic">verken</span>
            </>
          }
          description={`Ett urval av designer skapade i salongen. Följ @${SOCIAL.instagram} för fler reels och dagliga uppdateringar.`}
        />

        <div className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
          {GALLERY.map((item, i) => (
            <Tile
              key={item.id}
              item={item}
              index={i}
              onOpen={() => setActive(item)}
            />
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <a
            href={instagramHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-glass px-6 py-3 text-xs uppercase tracking-[0.28em] text-ink ring-chrome transition-transform hover:-translate-y-0.5"
          >
            Se mer på Instagram
            <ExternalLink size={12} strokeWidth={1.6} />
          </a>
        </div>
      </div>

      <AnimatePresence>
        {active ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/70 p-5 backdrop-blur-md"
            onClick={close}
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative aspect-[4/5] w-full max-w-md overflow-hidden rounded-[var(--radius-xl)] ring-chrome"
              onClick={(e) => e.stopPropagation()}
            >
              {active.src ? (
                <Image
                  src={active.src}
                  alt={active.alt}
                  fill
                  sizes="(max-width: 640px) 90vw, 28rem"
                  className="object-cover"
                />
              ) : (
                <div
                  className="h-full w-full"
                  style={{ background: active.gradient }}
                />
              )}
              <button
                onClick={close}
                aria-label="Stäng"
                className="absolute right-3 top-3 rounded-full bg-glass p-2 text-ink ring-chrome"
              >
                <X size={16} strokeWidth={1.6} />
              </button>
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t from-ink/60 to-transparent p-5">
                <p className="font-display text-2xl text-white">
                  {active.label ?? active.alt}
                </p>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
