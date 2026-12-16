import { ArrowRight, Phone } from "lucide-react";
import { contacts, finalCta, form } from "@/content";
import { HighlightTitle } from "./HighlightTitle";
import { WhatsAppIcon } from "./icons";
import { MotionBackground } from "./MotionBackground";

/** §4.11 CTA finale — fondo nero con diagonale rossa e sfondo in movimento. */
export function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-flex-black py-20 md:py-28">
      <MotionBackground fade={false} />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[10%] top-1/2 h-24 w-[120%] -translate-y-1/2 -rotate-[8deg] bg-gradient-to-r from-transparent via-flex-red/35 to-transparent md:h-32"
      />
      <div className="relative mx-auto max-w-4xl px-4 text-center md:px-6" data-reveal="">
        <HighlightTitle title={finalCta.title} className="text-[2.6rem] sm:text-6xl md:text-7xl" />
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/90 md:text-xl">{finalCta.text}</p>
        <a href={`#${form.anchor}`} className="btn-primary btn-glow mt-9 w-full !min-h-[60px] !text-[1.35rem] sm:w-auto sm:px-12">
          <span className="btn-fx" aria-hidden="true" />
          {finalCta.cta}
          <ArrowRight className="btn-arrow size-6 shrink-0" aria-hidden="true" />
        </a>
        <p className="mt-6 flex flex-col items-center justify-center gap-3 text-[1.0625rem] sm:flex-row sm:gap-6">
          <a href={contacts.phone.href} className="inline-flex items-center gap-2 font-semibold underline-offset-4 hover:underline">
            <Phone className="size-5 text-flex-red" aria-hidden="true" />
            {finalCta.callLabel}
          </a>
          <span aria-hidden="true" className="hidden text-white/40 sm:inline">
            ·
          </span>
          <a
            href={contacts.whatsapp.prefilledUrl}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-2 font-semibold underline-offset-4 hover:underline"
          >
            <WhatsAppIcon size={20} className="text-whatsapp" />
            {finalCta.whatsappLabel}
          </a>
        </p>
      </div>
    </section>
  );
}
