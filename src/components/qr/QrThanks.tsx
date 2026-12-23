"use client";

import { useEffect, useMemo, useSyncExternalStore } from "react";
import { useSearchParams } from "next/navigation";
import { contacts, qrPromo } from "@/content";
import { cleanDisplayName, cleanGiftCode, fireConfetti, parseSavedGift, readSavedGiftRaw } from "@/lib/qr";
import { InstagramIcon, WhatsAppIcon } from "../icons";

const noopSubscribe = () => () => {};

/** Contenuto di /qr/grazie: nome e codice dall'URL (o dal regalo salvato nel browser). */
export function QrThanks() {
  const params = useSearchParams();
  const savedRaw = useSyncExternalStore(noopSubscribe, readSavedGiftRaw, () => null);
  const saved = useMemo(() => parseSavedGift(savedRaw), [savedRaw]);
  const code = cleanGiftCode(params.get("c")) || saved?.code || "";
  const nome = cleanDisplayName(params.get("n") || saved?.nome || "").toLocaleUpperCase("it-IT");

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem("flex_qr_confetti")) return;
      window.sessionStorage.setItem("flex_qr_confetti", "1");
    } catch {
      /* sessionStorage non disponibile */
    }
    const t = window.setTimeout(() => fireConfetti({ x: window.innerWidth / 2, y: window.innerHeight * 0.3 }), 300);
    return () => window.clearTimeout(t);
  }, []);

  const wa = `${contacts.whatsapp.url}?text=${encodeURIComponent(qrPromo.thanks.whatsappMessage(code || "—"))}`;

  return (
    <>
      <h1 className="mt-7 font-title text-[2.3rem] leading-[1.05] sm:text-5xl">
        <span className="text-chrome">{qrPromo.thanks.title(nome || undefined)}</span>
      </h1>
      {code ? (
        <div className="qr-voucher mt-8 px-5 py-7">
          <p className="font-title text-xl text-flex-grey">{qrPromo.thanks.codeLabel}</p>
          <p className="mt-1 font-title text-[3.2rem] leading-none tracking-wide text-white">{code}</p>
          <p className="mt-3 font-semibold text-white/90">{qrPromo.thanks.codeCaption}</p>
        </div>
      ) : null}
      <p className="mt-6 text-lg leading-relaxed text-white/90">{qrPromo.thanks.text}</p>
      <a href={wa} target="_blank" rel="noopener" className="btn-whatsapp mt-8 w-full !min-h-[60px] !text-[1.2rem]">
        <WhatsAppIcon size={24} />
        {qrPromo.thanks.whatsappCta}
      </a>
      <a href={contacts.googleMaps.directions} target="_blank" rel="noopener" className="btn-secondary mt-3 w-full">
        {qrPromo.thanks.directionsCta}
      </a>
      <a
        href={contacts.instagram.url}
        target="_blank"
        rel="noopener"
        className="mt-8 inline-flex items-center gap-2 font-semibold underline-offset-4 hover:underline"
      >
        <InstagramIcon size={22} className="text-flex-red" />
        {qrPromo.thanks.instagram}
      </a>
    </>
  );
}
