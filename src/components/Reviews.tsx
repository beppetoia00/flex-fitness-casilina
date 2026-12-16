import { contacts, form, googleRating, reviews, reviewsSection } from "@/content";
import { HighlightTitle, SkewBars } from "./HighlightTitle";
import { GoogleG, Stars } from "./icons";
import { ReviewCard } from "./ReviewCard";

const rating = googleRating.value.toLocaleString("it-IT", { minimumFractionDigits: 1 });

/** §4.8 Recensioni Google (id="recensioni") — carosello su mobile, griglia 3 colonne su desktop. */
export function Reviews() {
  return (
    <section id="recensioni" aria-labelledby="titolo-recensioni" className="bg-flex-black py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="text-center" data-reveal="">
          <SkewBars />
          <HighlightTitle
            id="titolo-recensioni"
            title={reviewsSection.title}
            focusTarget
            className="mt-4 text-4xl sm:text-5xl md:text-6xl"
          />
          <a
            href={contacts.googleMaps.listing}
            target="_blank"
            rel="noopener"
            className="mt-8 inline-flex flex-col items-center gap-2 rounded-xl px-6 py-3 transition-colors hover:bg-white/[0.04]"
          >
            <span className="flex items-center gap-3">
              <span className="inline-flex size-12 items-center justify-center rounded-full bg-white">
                <GoogleG size={28} />
              </span>
              <span className="font-title text-6xl text-white" aria-hidden="true">
                {rating}
              </span>
              <Stars value={googleRating.value} size={26} />
            </span>
            <span className="text-white/85 underline-offset-4 hover:underline">
              <span className="sr-only">Valutazione {rating} su 5 · </span>
              {googleRating.count} {reviewsSection.countLabel}
            </span>
          </a>
        </div>

        <ul
          className="carousel mt-10"
          tabIndex={0}
          aria-label={reviewsSection.carouselLabel}
        >
          {reviews.map((r, i) => (
            <ReviewCard key={r.name} review={r} index={i} />
          ))}
        </ul>

        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <a
            href={contacts.googleMaps.listing}
            target="_blank"
            rel="noopener"
            className="btn-secondary w-full sm:w-auto"
          >
            {reviewsSection.allReviewsCta}
          </a>
          <a href={`#${form.anchor}`} className="btn-primary w-full sm:w-auto">
            {reviewsSection.cta}
          </a>
        </div>
      </div>
    </section>
  );
}
