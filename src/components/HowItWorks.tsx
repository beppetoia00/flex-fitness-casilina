import { form, howItWorks } from "@/content";
import { HighlightTitle } from "./HighlightTitle";

/** §4.6 "Come funziona" — sezione chiara, testo nero, numeri rossi grandi e collegamento diagonale. */
export function HowItWorks() {
  return (
    <section className="bg-flex-light py-16 text-flex-black md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6" data-reveal="">
        <HighlightTitle
          title={howItWorks.title}
          tone="dark"
          className="max-w-4xl text-4xl sm:text-5xl md:text-6xl"
        />
        <ol className="relative mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
          {howItWorks.steps.map((step, index) => (
            <li key={step.title} className="relative">
              {index < howItWorks.steps.length - 1 ? (
                <span
                  aria-hidden="true"
                  className="absolute left-[4.6rem] top-[2.4rem] hidden h-[3px] w-[calc(100%-5rem)] origin-left -skew-x-[8deg] -rotate-[8deg] bg-gradient-to-r from-flex-red to-flex-red/10 md:block"
                />
              ) : null}
              {index < howItWorks.steps.length - 1 ? (
                <span
                  aria-hidden="true"
                  className="absolute left-[1.6rem] top-[5.4rem] h-[calc(100%-3rem)] w-[3px] -skew-y-[8deg] bg-gradient-to-b from-flex-red to-flex-red/10 md:hidden"
                />
              ) : null}
              <div className="relative flex gap-5 md:block">
                <span className="font-title text-[5rem] leading-[0.85] text-flex-red" aria-hidden="true">
                  {index + 1}
                </span>
                <div>
                  <h3 className="font-title text-[1.75rem] md:mt-4">
                    <span className="sr-only">{index + 1}. </span>
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[1.0625rem] leading-relaxed text-flex-black/85">{step.text}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-12 text-center md:text-left">
          <a href={`#${form.anchor}`} className="btn-primary w-full sm:w-auto sm:px-10">
            {howItWorks.cta}
          </a>
        </div>
      </div>
    </section>
  );
}
