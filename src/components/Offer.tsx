import { ArrowRight } from "lucide-react";
import { form, offer } from "@/content";
import { formatEuro, stackTotal, visibleStackItems } from "@/lib/offer";
import { HighlightTitle } from "./HighlightTitle";

/** §4.5 Offerta "Flex Start" (stack Hormozi). Valori e totale solo se confermati in content.ts. */
export function Offer() {
  const items = visibleStackItems(offer.stack);
  const total = stackTotal(items);
  const showValues = total !== null;
  const scarcityN = offer.scarcity.perMonth;
  const showScarcity = offer.scarcity.enabled && typeof scarcityN === "number" && scarcityN > 0;

  return (
    <section className="bg-flex-black px-4 py-16 md:px-6 md:py-24">
      <div
        className="relative mx-auto max-w-4xl overflow-hidden rounded-xl border-2 border-flex-red bg-flex-black-deep px-5 py-10 shadow-[0_0_90px_-30px_rgb(228_21_31/0.6)] sm:px-10 md:py-14"
        data-reveal=""
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-10 h-40 w-72 -skew-x-[8deg] bg-flex-red/10"
        />
        <div className="relative text-center">
          <p className="badge-skew">
            <span>{offer.badge}</span>
          </p>
          <HighlightTitle title={offer.title} className="mx-auto mt-5 max-w-3xl text-4xl sm:text-5xl md:text-[3.6rem]" />
          <p className="mt-4 text-lg text-white/85">{offer.subtitle}</p>
        </div>

        <ol className="relative mt-10 space-y-3">
          {items.map((item, index) => (
            <li
              key={item.name}
              className="flex items-center gap-4 rounded-lg border border-white/10 bg-flex-black p-4 sm:gap-6 sm:p-5"
            >
              <span className="w-12 shrink-0 text-center font-title text-5xl text-flex-red sm:w-16 sm:text-6xl" aria-hidden="true">
                {index + 1}
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="font-title text-xl text-white sm:text-2xl">{item.name}</h3>
                <p className="mt-1 text-[0.975rem] leading-relaxed text-white/80">{item.text}</p>
              </div>
              <span className="shrink-0 self-center">
                {showValues && typeof item.value === "number" ? (
                  <span className="font-title text-2xl text-white">{formatEuro(item.value)}</span>
                ) : (
                  <span className="badge-skew !px-3 !py-1">
                    <span className="!text-sm">{offer.freeLabel}</span>
                  </span>
                )}
              </span>
            </li>
          ))}
        </ol>

        <div className="relative mt-8 text-center">
          {showValues && total !== null ? (
            <p className="font-title text-2xl text-white/70">
              {offer.totalLabel} <s className="decoration-flex-red decoration-[3px]">{formatEuro(total)}</s>
            </p>
          ) : null}
          <p className="mt-2 font-title text-5xl text-flex-red sm:text-6xl">{offer.priceLabel}</p>
          {showScarcity ? (
            <p className="mx-auto mt-4 max-w-xl text-white/85">{offer.scarcity.text(scarcityN as number)}</p>
          ) : null}
          <a href={`#${form.anchor}`} className="btn-primary btn-glow mt-8 w-full !min-h-[60px] !text-[1.35rem] sm:w-auto sm:px-12">
            <span className="btn-fx" aria-hidden="true" />
            {offer.cta}
            <ArrowRight className="btn-arrow size-6 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
