import Image from "next/image";
import { contacts, footer, header } from "@/content";
import { InstagramIcon } from "./icons";
import { CookiePreferencesButton, FooterCopyright } from "./FooterClient";

const linkClass = "underline-offset-4 hover:text-white hover:underline";

/** §4.12 Footer — su tutte le pagine, con ragione sociale e P.IVA. */
export function Footer() {
  const buildYear = new Date().getFullYear();
  return (
    <footer className="border-t border-white/10 bg-flex-black text-white/80">
      <div className="mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-14">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="space-y-1.5 text-[0.975rem]">
            <Image
              src="/logo-flex-fitness.png"
              alt={header.logoAlt}
              width={4327}
              height={1690}
              sizes="144px"
              className="mb-5 h-14 w-auto"
            />
            <p className="text-lg font-semibold text-white">{footer.name}</p>
            <p>{footer.legalLine}</p>
            <p>{footer.addressLine}</p>
            <p className="flex flex-wrap gap-x-2">
              <a href={contacts.phone.href} className={linkClass}>
                {footer.contactLine[0]}
              </a>
              <span aria-hidden="true">·</span>
              <a href={contacts.whatsapp.prefilledUrl} target="_blank" rel="noopener" className={linkClass}>
                {footer.contactLine[1]}
              </a>
              <span aria-hidden="true">·</span>
              <a href={contacts.email.href} className={`${linkClass} break-all`}>
                {footer.contactLine[2]}
              </a>
            </p>
          </div>
          <a
            href={contacts.instagram.url}
            target="_blank"
            rel="noopener"
            aria-label={footer.instagramLabel}
            className="inline-flex size-12 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-flex-red hover:text-flex-red-light"
          >
            <InstagramIcon size={24} />
          </a>
        </div>

        <nav aria-label="Note legali" className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-2 text-[0.975rem]">
          <a href="/privacy" className={linkClass}>
            {footer.privacy}
          </a>
          <span aria-hidden="true">·</span>
          <a href="/cookie" className={linkClass}>
            {footer.cookie}
          </a>
          <span aria-hidden="true">·</span>
          <CookiePreferencesButton className={`${linkClass} cursor-pointer`} />
        </nav>

        <p className="mt-6 text-sm text-white/70">
          <FooterCopyright buildYear={buildYear} />
        </p>
        <p className="mt-2 text-xs text-white/60">
          <a href={footer.credit.url} target="_blank" rel="noopener" className={linkClass}>
            {footer.credit.text}
          </a>
        </p>
      </div>
    </footer>
  );
}
