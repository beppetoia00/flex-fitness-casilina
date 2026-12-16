"use client";

import { useEffect, useState } from "react";
import { Flame, Phone } from "lucide-react";
import { contacts, form, mobileBar } from "@/content";
import { WhatsAppIcon } from "./icons";

/**
 * §4.13 Barra fissa mobile (< 768px): Chiama · WhatsApp · Prova gratis.
 * Si nasconde quando il modulo è a schermo (IntersectionObserver) e mentre il banner cookie è aperto (CSS).
 */
export function MobileBar() {
  const [formVisible, setFormVisible] = useState(false);

  useEffect(() => {
    const target = document.getElementById(form.anchor);
    if (!target) return;
    const observer = new IntersectionObserver(([entry]) => setFormVisible(entry.isIntersecting), {
      threshold: 0,
    });
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  const item = "flex h-full flex-col items-center justify-center gap-1 font-button text-[0.95rem] leading-none";

  return (
    <nav
      aria-label={mobileBar.label}
      data-hidden={formVisible ? "true" : "false"}
      inert={formVisible}
      className="mobile-bar fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-flex-black md:hidden"
    >
      <div className="grid h-[var(--mobile-bar-h)] grid-cols-3">
        <a href={contacts.phone.href} className={`${item} text-white`}>
          <Phone className="size-5" aria-hidden="true" />
          {mobileBar.call}
        </a>
        <a
          href={contacts.whatsapp.prefilledUrl}
          target="_blank"
          rel="noopener"
          className={`${item} bg-whatsapp text-flex-black-deep`}
        >
          <WhatsAppIcon size={20} />
          {mobileBar.whatsapp}
        </a>
        <a href={`#${form.anchor}`} className={`${item} bg-flex-red text-white`}>
          <Flame className="flame-flicker size-5" aria-hidden="true" />
          {mobileBar.trial}
        </a>
      </div>
      <div className="h-[env(safe-area-inset-bottom)] bg-flex-black" />
    </nav>
  );
}
