import type { ReactNode } from "react";
import { legal } from "@/content";
import { Header } from "./Header";

/** Contenitore delle pagine legali: header minimale, titolo e testo leggibile. */
export function LegalPage({ title, showDraftBanner = false, children }: { title: string; showDraftBanner?: boolean; children: ReactNode }) {
  return (
    <>
      <Header variant="minimal" />
      <main className="bg-flex-black">
        <article className="mx-auto max-w-3xl px-4 py-12 md:px-6 md:py-16">
          {showDraftBanner && legal.privacyIsDraft ? (
            <p role="note" className="mb-8 rounded-md border-2 border-dashed border-flex-red-light bg-flex-red/10 px-4 py-3 font-semibold text-white">
              {legal.draftBanner}
            </p>
          ) : null}
          <h1 className="font-title text-4xl sm:text-5xl">
            <span className="text-chrome">{title}</span>
          </h1>
          <p className="mt-3 text-sm text-flex-grey">Ultimo aggiornamento: {legal.lastUpdated}</p>
          <div className="legal">{children}</div>
        </article>
      </main>
    </>
  );
}
