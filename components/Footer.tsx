import { Mail, MapPin, Phone } from "lucide-react";
import { IconInstagram } from "@/components/ui/IconInstagram";
import {
  ADDRESS,
  CONTACT,
  SITE,
  SOCIAL,
  instagramHref,
  mapsHref,
  telHref,
  tiktokHref,
} from "@/lib/config";

export function Footer() {
  const year = new Date().getFullYear();
  const tiktok = tiktokHref();
  return (
    <footer className="border-t border-nude-200/60 bg-bone">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-3">
        <div>
          <p className="font-display text-2xl text-ink">{SITE.name}</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink-soft">
            {SITE.description}
          </p>
        </div>

        <div className="text-sm text-ink-soft">
          <p className="mb-3 text-[0.7rem] uppercase tracking-[0.28em] text-rose-deep">
            Kontakt
          </p>
          <ul className="space-y-2.5">
            <li>
              <a
                href={mapsHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-ink"
              >
                <MapPin size={14} strokeWidth={1.4} />
                {ADDRESS.street}, {ADDRESS.city}
              </a>
            </li>
            <li>
              <a href={telHref()} className="inline-flex items-center gap-2 hover:text-ink">
                <Phone size={14} strokeWidth={1.4} />
                {CONTACT.phoneDisplay}
              </a>
            </li>
            {CONTACT.email ? (
              <li>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="inline-flex items-center gap-2 hover:text-ink"
                >
                  <Mail size={14} strokeWidth={1.4} />
                  {CONTACT.email}
                </a>
              </li>
            ) : null}
          </ul>
        </div>

        <div className="text-sm text-ink-soft">
          <p className="mb-3 text-[0.7rem] uppercase tracking-[0.28em] text-rose-deep">
            Följ
          </p>
          <ul className="space-y-2.5">
            <li>
              <a
                href={instagramHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-ink"
              >
                <IconInstagram size={14} strokeWidth={1.4} />@{SOCIAL.instagram}
              </a>
            </li>
            {tiktok ? (
              <li>
                <a
                  href={tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-ink"
                >
                  TikTok @{SOCIAL.tiktok}
                </a>
              </li>
            ) : null}
          </ul>
        </div>
      </div>

      <div className="border-t border-nude-200/50">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-5 py-6 text-[0.7rem] uppercase tracking-[0.24em] text-ink-soft sm:flex-row sm:px-8">
          <p>
            © {year} {SITE.name}. Alla rättigheter förbehållna.
          </p>
          <p>{SITE.city} · Sverige</p>
        </div>
      </div>
    </footer>
  );
}
