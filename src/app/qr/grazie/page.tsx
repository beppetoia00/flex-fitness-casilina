import type { Metadata } from "next";
import { Suspense } from "react";
import { Gift } from "lucide-react";
import { business, openingHours, qrPromo } from "@/content";
import { Header } from "@/components/Header";
import { LeadConversion } from "@/components/ThankYou";
import { QrThanks } from "@/components/qr/QrThanks";

// Conferma del regalo del volantino: esclusa dai motori di ricerca.
export const metadata: Metadata = {
  title: qrPromo.thanks.metaTitle,
  robots: { index: false, follow: false },
};

export default function QrGraziePage() {
  return (
    <>
      <Header variant="minimal" />
      <main className="bg-flex-black">
        <div className="mx-auto max-w-[480px] px-4 py-12 text-center">
          <span className="mx-auto inline-flex size-24 items-center justify-center rounded-full bg-flex-red shadow-[0_0_60px_-10px_rgb(228_21_31/0.8)]">
            <Gift className="size-12 text-white" strokeWidth={2.4} aria-hidden="true" />
          </span>
          <Suspense
            fallback={
              <h1 className="mt-7 font-title text-[2.3rem] leading-[1.05]">
                <span className="text-chrome">{qrPromo.thanks.title()}</span>
              </h1>
            }
          >
            <QrThanks />
          </Suspense>
          <div className="mt-10 border-t border-white/10 pt-6 text-sm leading-relaxed text-flex-grey">
            <p>{business.address.full}</p>
            <p className="mt-1">
              {openingHours.map((h) => `${h.label} ${h.opens}–${h.closes}`).join(" · ")}
            </p>
          </div>
        </div>
      </main>
      <LeadConversion />
    </>
  );
}
