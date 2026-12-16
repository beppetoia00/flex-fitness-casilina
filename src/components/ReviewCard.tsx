"use client";

import { useState, useSyncExternalStore } from "react";
import { reviewsSection, showReviewDates } from "@/content";
import { reviewDatesVisible, truncateText } from "@/lib/reviews";
import { GoogleG, Stars } from "./icons";

const noopSubscribe = () => () => {};

type Review = { name: string; stars: number; when: string; text: string };

/** Card recensione: iniziale nel cerchio rosso, 5 stelle, "Recensione Google", testo con "Leggi tutto". */
export function ReviewCard({ review, index }: { review: Review; index: number }) {
  const [expanded, setExpanded] = useState(false);
  // Le date si nascondono da sole dopo la scadenza (§4.8), senza errori di idratazione.
  const datesVisible = useSyncExternalStore(
    noopSubscribe,
    () => reviewDatesVisible(),
    () => showReviewDates,
  );
  const { short, truncated } = truncateText(review.text, reviewsSection.truncateAt);
  const textId = `recensione-${index}`;

  return (
    <li className="relative flex h-full flex-col rounded-lg border border-white/10 bg-flex-black-deep p-4 sm:p-5">
      <div className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-flex-red font-title text-2xl text-white"
        >
          {review.name.charAt(0)}
        </span>
        <div className="min-w-0">
          <p className="font-semibold text-white">{review.name}</p>
          <p className="mt-0.5 flex items-center gap-2">
            <Stars value={review.stars} size={16} />
            <span className="sr-only">{review.stars} stelle su 5</span>
          </p>
        </div>
      </div>
      <p className="mt-3 flex flex-wrap items-center gap-x-1.5 text-xs text-flex-grey">
        <GoogleG size={13} />
        <span>{reviewsSection.sourceLabel}</span>
        {datesVisible ? <span>· {review.when}</span> : null}
      </p>
      <p id={textId} className="mt-3 flex-1 text-[0.975rem] leading-relaxed text-white/85">
        {expanded || !truncated ? review.text : short}
      </p>
      {truncated && !expanded ? (
        <button
          type="button"
          aria-expanded={false}
          aria-controls={textId}
          onClick={() => setExpanded(true)}
          className="mt-3 self-start font-semibold text-flex-red-light underline underline-offset-4 hover:text-white"
        >
          {reviewsSection.readMore}
        </button>
      ) : null}
    </li>
  );
}
