import type { Metadata } from "next";
import { Suspense } from "react";
import { Check } from "lucide-react";
import { contacts, thankYou } from "@/content";
import { Header } from "@/components/Header";
import { InstagramIcon, WhatsAppIcon } from "@/components/icons";
import { LeadConversion, ThankYouTitle } from "@/components/ThankYou";

// §6.4: pagina di ringraziamento, esclusa dai motori di ricerca.
export const metadata: Metadata = {
  title: thankYou.metaTitle,
  robots: { index: false, follow: false },
};

export default function GraziePage() {
  return (
    <>
      <Header variant="minimal" />
      <main className="bg-flex-black">
        <div className="mx-auto max-w-2xl px-4 py-14 text-center md:py-20">
          <span className="mx-auto inline-flex size-24 items-center justify-center rounded-full bg-flex-red shadow-[0_0_60px_-10px_rgb(228_21_31/0.8)]">
            <Check className="size-14 text-white" strokeWidth={3} aria-hidden="true" />
          </span>
          <h1 className="mt-8 font-title text-[2.6rem] sm:text-6xl">
            <span className="text-chrome">
              <Suspense fallback={thankYou.title()}>
                <ThankYouTitle />
              </Suspense>
            </span>
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-white/90">{thankYou.text}</p>
          <a
            href={contacts.whatsapp.prefilledUrl}
            target="_blank"
            rel="noopener"
            className="btn-whatsapp mt-8 w-full !min-h-[60px] !text-[1.25rem] sm:w-auto sm:px-10"
          >
            <WhatsAppIcon size={24} />
            {thankYou.whatsappCta}
          </a>
          <div className="mt-10 rounded-lg border border-white/15 bg-flex-black-deep p-6 text-left">
            <h2 className="font-title text-2xl text-white">{thankYou.firstDayTitle}</h2>
            <p className="mt-2 leading-relaxed text-white/85">{thankYou.firstDayText}</p>
          </div>
          <a
            href={contacts.instagram.url}
            target="_blank"
            rel="noopener"
            className="mt-8 inline-flex items-center gap-2 font-semibold underline-offset-4 hover:underline"
          >
            <InstagramIcon size={22} className="text-flex-red" />
            {thankYou.instagram}
          </a>
        </div>
      </main>
      <LeadConversion />
    </>
  );
}
