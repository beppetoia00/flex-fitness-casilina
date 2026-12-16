import type { ElementType } from "react";
import type { Title } from "@/content";

type Tone = "chrome" | "dark" | "white";

const toneClass: Record<Tone, string> = {
  chrome: "text-chrome",
  dark: "text-flex-black",
  white: "text-white",
};

/** Titolo del brief con una sola parola chiave in rosso (§2.2); il resto cromato su fondo scuro. */
export function HighlightTitle({
  title,
  as: Tag = "h2",
  tone = "chrome",
  className = "",
  id,
  focusTarget = false,
}: {
  title: Title;
  as?: ElementType;
  tone?: Tone;
  className?: string;
  id?: string;
  focusTarget?: boolean;
}) {
  const { text, highlight } = title;
  const index = highlight ? text.indexOf(highlight) : -1;
  const parts =
    index >= 0 && highlight
      ? [
          { t: text.slice(0, index), hl: false },
          { t: highlight, hl: true },
          { t: text.slice(index + highlight.length), hl: false },
        ]
      : [{ t: text, hl: false }];
  return (
    <Tag
      id={id}
      className={`font-title ${className}`}
      {...(focusTarget ? { tabIndex: -1, "data-focus-target": "" } : {})}
    >
      {parts
        .filter((p) => p.t.length > 0)
        .map((p, i) => (
          <span key={i} className={p.hl ? "text-keyword" : toneClass[tone]}>
            {p.t}
          </span>
        ))}
    </Tag>
  );
}

/** Piccolo accento con tre barre inclinate, sopra i titoli di sezione. */
export function SkewBars({ className = "" }: { className?: string }) {
  return (
    <span className={`skew-bars ${className}`} aria-hidden="true">
      <i />
      <i />
      <i />
    </span>
  );
}
