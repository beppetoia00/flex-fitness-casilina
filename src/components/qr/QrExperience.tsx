"use client";

import { useMemo, useRef, useState, useSyncExternalStore } from "react";
import { contacts, qrPromo } from "@/content";
import { fireConfetti, parseSavedGift, readSavedGiftRaw } from "@/lib/qr";
import { WhatsAppIcon } from "../icons";
import { GiftBoxSvg } from "./GiftBox";
import { QrForm } from "./QrForm";

const noopSubscribe = () => () => {};

/**
 * Pagina /qr: 1) pacco regalo da aprire, 2) premio, 3) modulo.
 * Premio e modulo sono sempre nella pagina (anche senza JavaScript); il pacco è l'anteprima.
 */
export function QrExperience() {
  const [state, setState] = useState<"closed" | "open">("closed");
  // Regalo già ritirato (localStorage): letto solo nel browser, null durante il prerender.
  const savedRaw = useSyncExternalStore(noopSubscribe, readSavedGiftRaw, () => null);
  const saved = useMemo(() => parseSavedGift(savedRaw), [savedRaw]);
  const prizeRef = useRef<HTMLElement>(null);
  const giftRef = useRef<HTMLButtonElement>(null);

  function openGift() {
    if (state === "open") {
      prizeRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    setState("open");
    const rect = giftRef.current?.getBoundingClientRect();
    window.setTimeout(() => {
      fireConfetti(rect ? { x: rect.left + rect.width / 2, y: rect.top + rect.height * 0.4 } : undefined);
    }, 250);
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    window.setTimeout(
      () => prizeRef.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" }),
      reduce ? 400 : 1300,
    );
  }

  if (saved) {
    const wa = `${contacts.whatsapp.url}?text=${encodeURIComponent(qrPromo.thanks.whatsappMessage(saved.code))}`;
    return (
      <section className="mx-auto max-w-[480px] px-4 py-12 text-center">
        <h1 className="font-title text-[2.3rem] leading-[1.05]">
          <span className="text-chrome">{qrPromo.already.title}</span>
        </h1>
        <p className="mt-4 text-lg text-white/90">{qrPromo.already.text}</p>
        <div className="qr-voucher mt-8 px-5 py-7">
          <p className="font-title text-xl text-flex-grey">{qrPromo.thanks.codeLabel}</p>
          <p className="mt-1 font-title text-[3.2rem] leading-none tracking-wide text-white">{saved.code}</p>
          <p className="mt-3 font-semibold text-white/90">{qrPromo.thanks.codeCaption}</p>
        </div>
        <a href={wa} target="_blank" rel="noopener" className="btn-whatsapp mt-8 w-full !min-h-[60px]">
          <WhatsAppIcon size={24} />
          {qrPromo.thanks.whatsappCta}
        </a>
        <a href={contacts.googleMaps.directions} target="_blank" rel="noopener" className="btn-secondary mt-3 w-full">
          {qrPromo.thanks.directionsCta}
        </a>
      </section>
    );
  }

  return (
    <>
      {/* 1 — Il regalo */}
      <section className="relative flex min-h-[calc(100svh-var(--header-h))] flex-col items-center justify-start overflow-hidden px-4 pb-10 pt-7 text-center sm:justify-center">
        <span aria-hidden="true" className="qr-bokeh left-[8%] top-[12%] size-24 bg-flex-red" />
        <span aria-hidden="true" className="qr-bokeh right-[10%] top-[22%] size-16 bg-white" />
        <span aria-hidden="true" className="qr-bokeh bottom-[18%] left-[16%] size-14 bg-white" />
        <span aria-hidden="true" className="qr-bokeh bottom-[10%] right-[14%] size-28 bg-flex-red" />

        <h1 className="relative mx-auto max-w-[480px] font-title text-[2.6rem] leading-[1.02] sm:text-[3.2rem]">
          <span className="text-chrome">{qrPromo.gift.title}</span>
        </h1>
        <p className="relative mx-auto mt-3 max-w-[420px] text-lg text-white/90">{qrPromo.gift.subtitle}</p>

        <div className="relative mt-5">
          <button
            ref={giftRef}
            type="button"
            className="qr-gift"
            data-state={state}
            aria-label={qrPromo.gift.ariaLabel}
            aria-expanded={state === "open"}
            aria-controls="il-tuo-regalo"
            onClick={openGift}
          >
            <GiftBoxSvg />
          </button>
        </div>
        <p className="relative mt-3 text-base font-semibold text-flex-grey" aria-hidden={state === "open"}>
          {state === "open" ? "" : qrPromo.gift.hint}
        </p>
      </section>

      {/* 2 — Il premio + 3 — il modulo */}
      <section
        ref={prizeRef}
        id="il-tuo-regalo"
        className="scroll-mt-[var(--header-h)] border-t border-white/10 bg-flex-black-deep px-4 pb-14 pt-10"
      >
        <div className="mx-auto max-w-[480px] text-center">
          <span className="badge-skew">
            <span>{qrPromo.prize.badge}</span>
          </span>
          <h2 className="mt-5 font-title text-[4.2rem] leading-[0.95] sm:text-[5rem]">
            <span className="text-keyword [text-shadow:0_0_40px_rgb(228_21_31/0.45)]">{qrPromo.prize.title}</span>
          </h2>
          <p className="mx-auto mt-5 inline-block rounded-md border border-white/20 bg-[#8E0D14] px-4 py-2.5 font-title text-[1.35rem] leading-tight text-white">
            {qrPromo.prize.extraBefore} <span className="text-[#FFE14D]">{qrPromo.prize.extraHighlight}</span>
          </p>
          <p className="mt-6 text-lg leading-relaxed text-white/90">{qrPromo.prize.text}</p>
          {qrPromo.prize.conditions ? (
            <p className="mt-3 text-sm text-flex-grey">{qrPromo.prize.conditions}</p>
          ) : null}
        </div>
        <div className="mx-auto mt-8 max-w-[480px]">
          <QrForm />
        </div>
      </section>
    </>
  );
}
