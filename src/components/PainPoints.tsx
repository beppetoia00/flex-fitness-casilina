import { CircleHelp, Clock, Repeat, UserX } from "lucide-react";
import { painPoints } from "@/content";
import { HighlightTitle, SkewBars } from "./HighlightTitle";

const ICONS = { repeat: Repeat, help: CircleHelp, clock: Clock, "user-x": UserX } as const;

/** §4.3 "Ti riconosci?" — fondo nero. */
export function PainPoints() {
  const closing = painPoints.closing;
  const i = closing.highlight ? closing.text.indexOf(closing.highlight) : -1;
  return (
    <section className="section-edge bg-flex-black py-16 md:py-24">
      <div className="mx-auto max-w-5xl px-4 md:px-6" data-reveal="">
        <SkewBars />
        <HighlightTitle title={painPoints.title} className="mt-4 text-4xl sm:text-5xl md:text-6xl" />
        <ul className="mt-10 grid gap-4 md:grid-cols-2">
          {painPoints.items.map((item) => {
            const Icon = ICONS[item.icon as keyof typeof ICONS];
            return (
              <li
                key={item.text}
                className="flex items-start gap-4 rounded-lg border border-white/10 bg-flex-black-deep p-5 md:p-6"
              >
                <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-md bg-flex-red/15">
                  <Icon className="size-6 text-flex-red" aria-hidden="true" />
                </span>
                <p className="text-[1.0625rem] leading-relaxed text-white/90">{item.text}</p>
              </li>
            );
          })}
        </ul>
        <p className="mt-12 max-w-4xl font-title text-[1.85rem] !leading-[1.12] text-white sm:text-4xl md:text-[2.6rem]">
          {i >= 0 ? (
            <>
              {closing.text.slice(0, i)}
              <span className="text-keyword">{closing.highlight}</span>
              {closing.text.slice(i + (closing.highlight?.length ?? 0))}
            </>
          ) : (
            closing.text
          )}
        </p>
      </div>
    </section>
  );
}
