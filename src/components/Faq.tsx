import { ChevronDown } from "lucide-react";
import { faq } from "@/content";
import { HighlightTitle, SkewBars } from "./HighlightTitle";

/** §4.10 FAQ (accordion nativo <details>). Le FAQ con risposta TODO non vengono mostrate. */
export function Faq() {
  const items = faq.items.filter((i): i is { q: string; a: string } => typeof i.a === "string" && i.a.length > 0);
  return (
    <section className="bg-flex-black py-16 md:py-24">
      <div className="mx-auto max-w-3xl px-4 md:px-6" data-reveal="">
        <SkewBars />
        <HighlightTitle title={faq.title} className="mt-4 text-4xl sm:text-5xl md:text-6xl" />
        <div className="mt-10 divide-y divide-white/10 border-y border-white/10">
          {items.map((item) => (
            <details key={item.q} className="faq-item group">
              <summary className="flex min-h-14 items-center justify-between gap-4 py-4 text-left text-lg font-semibold text-white transition-colors hover:text-flex-red-light">
                <span>{item.q}</span>
                <ChevronDown className="faq-chevron size-6 shrink-0 text-flex-red transition-transform duration-200" aria-hidden="true" />
              </summary>
              <p className="pb-5 pr-10 text-[1.0625rem] leading-relaxed text-white/85">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
