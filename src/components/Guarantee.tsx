import { ShieldCheck } from "lucide-react";
import { guarantee } from "@/content";
import { HighlightTitle } from "./HighlightTitle";

/** §4.7 Garanzia "Zero Pressione" — box centrato con scudo rosso. */
export function Guarantee() {
  return (
    <section className="bg-flex-black-deep px-4 py-16 md:px-6 md:py-20">
      <div
        className="mx-auto max-w-3xl rounded-xl border border-white/15 bg-flex-black p-8 text-center sm:p-12"
        data-reveal=""
      >
        <span className="mx-auto inline-flex size-20 items-center justify-center rounded-full bg-flex-red/15">
          <ShieldCheck className="size-11 text-flex-red" aria-hidden="true" />
        </span>
        <HighlightTitle title={guarantee.title} className="mt-5 text-4xl sm:text-5xl" />
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/85">{guarantee.text}</p>
      </div>
    </section>
  );
}
