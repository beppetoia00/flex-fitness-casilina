import { ArrowRight, Check } from "lucide-react";
import { contacts, form, googleRating, hero } from "@/content";
import { HighlightTitle } from "./HighlightTitle";
import { GoogleG, Stars } from "./icons";
import { LeadForm } from "./LeadForm";
import { MotionBackground } from "./MotionBackground";

const rating = googleRating.value.toLocaleString("it-IT", { minimumFractionDigits: 1 });

/** §4.2 Hero: testo a sinistra, modulo a destra (desktop) / subito sotto (mobile). */
export function Hero() {
  return (
    <section className="relative overflow-hidden bg-flex-black">
      <MotionBackground />
      <div className="relative mx-auto grid max-w-6xl gap-10 px-4 pb-16 pt-8 md:px-6 md:pt-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14 lg:pb-24">
        <div className="lg:pt-6">
          <p className="badge-skew">
            <span>{hero.badge}</span>
          </p>
          <HighlightTitle
            as="h1"
            title={hero.title}
            className="mt-5 text-[2.75rem] sm:text-6xl lg:text-[4.6rem]"
          />
          <p className="mt-5 max-w-xl text-[1.0625rem] leading-relaxed text-white/85 md:text-lg">
            {hero.subtitle}
          </p>
          <ul className="mt-6 space-y-3">
            {hero.bullets.map((b) => (
              <li key={b} className="flex items-start gap-3 text-[1.0625rem] font-semibold">
                <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-flex-red">
                  <Check className="size-4 text-white" strokeWidth={3} aria-hidden="true" />
                </span>
                <span>{b}</span>
              </li>
            ))}
          </ul>
          <a
            href="#recensioni"
            className="mt-7 inline-flex items-center gap-3 rounded-2xl border border-white/15 bg-white/[0.04] py-2 pl-2 pr-4 text-sm text-white/90 transition-colors hover:border-white/40 sm:rounded-full"
          >
            <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-white">
              <GoogleG size={18} />
            </span>
            <span className="flex flex-col leading-snug sm:flex-row sm:items-center sm:gap-1.5">
              <span className="flex items-center gap-2">
                <Stars value={googleRating.value} size={15} />
                <span className="sr-only">Valutazione {rating} su 5 · </span>
                <strong className="font-semibold text-white" aria-hidden="true">
                  {rating}
                </strong>
              </span>
              <span>
                <span aria-hidden="true" className="hidden sm:inline">
                  ·{" "}
                </span>
                {googleRating.count} {hero.ratingSuffix}
              </span>
            </span>
          </a>
          <div className="mt-8 lg:hidden">
            <a href={`#${form.anchor}`} className="btn-primary btn-glow w-full !text-[1.3rem]">
              <span className="btn-fx" aria-hidden="true" />
              {hero.mobileCta}
              <ArrowRight className="btn-arrow size-5 shrink-0" aria-hidden="true" />
            </a>
            <a
              href={contacts.whatsapp.prefilledUrl}
              target="_blank"
              rel="noopener"
              className="mt-4 block text-center font-semibold text-white underline decoration-whatsapp decoration-2 underline-offset-4"
            >
              {hero.whatsappLink}
            </a>
          </div>
        </div>
        <div className="lg:pt-2">
          <LeadForm />
        </div>
      </div>
    </section>
  );
}
