import Image from "next/image";
import { Phone } from "lucide-react";
import { contacts, form, header } from "@/content";
import { WhatsAppIcon } from "./icons";

/**
 * §4.1 Header sticky nero. `variant="landing"`: telefono + "PROVA GRATIS" (desktop) e icone (mobile).
 * `variant="minimal"`: solo logo che riporta alla landing (pagine grazie/privacy/cookie).
 */
export function Header({ variant = "landing" }: { variant?: "landing" | "minimal" }) {
  const logo = (
    <Image
      src="/logo-flex-fitness.png"
      alt={header.logoAlt}
      width={4327}
      height={1690}
      loading="eager"
      sizes="(min-width: 768px) 144px, 113px"
      className="h-11 w-auto md:h-14"
    />
  );

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-flex-black">
      <div className="mx-auto flex h-[var(--header-h)] max-w-6xl items-center justify-between gap-4 px-4 md:px-6">
        {variant === "landing" ? (
          logo
        ) : (
          <a href="/" className="rounded-sm">
            {logo}
          </a>
        )}

        {variant === "landing" ? (
          <>
            <div className="hidden items-center gap-6 md:flex">
              <a
                href={contacts.phone.href}
                className="inline-flex items-center gap-2 text-lg font-semibold text-white transition-colors hover:text-flex-red-light"
              >
                <Phone className="size-5 text-flex-red" aria-hidden="true" />
                {contacts.phone.display}
              </a>
              <a href={`#${form.anchor}`} className="btn-primary !min-h-12 !px-5">
                <span className="btn-fx" aria-hidden="true" />
                {header.cta}
              </a>
            </div>
            <div className="flex items-center gap-2 md:hidden">
              <a
                href={contacts.phone.href}
                aria-label={header.phoneAriaLabel}
                className="inline-flex size-11 items-center justify-center rounded-md border border-white/15 text-white"
              >
                <Phone className="size-5" aria-hidden="true" />
              </a>
              <a
                href={contacts.whatsapp.prefilledUrl}
                target="_blank"
                rel="noopener"
                aria-label={header.whatsappAriaLabel}
                className="inline-flex size-11 items-center justify-center rounded-md bg-whatsapp text-flex-black-deep"
              >
                <WhatsAppIcon size={22} />
              </a>
            </div>
          </>
        ) : null}
      </div>
    </header>
  );
}
