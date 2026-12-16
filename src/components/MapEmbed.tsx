"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowRight, MapPinned } from "lucide-react";
import { contacts, locationSection } from "@/content";
import { grantMapsConsent } from "@/lib/consent";
import { useConsent } from "./useConsent";

/**
 * §4.9 Mappa cliccabile. Prima del consenso "Mappe": immagine statica locale (nessuna richiesta a Google).
 * Dopo il consenso: iframe Google Maps sopra l'immagine (che resta come ripiego) e, sopra tutto,
 * un link trasparente a tutta superficie verso le indicazioni stradali.
 */
export function MapEmbed() {
  const consent = useConsent();
  const mapsAllowed = consent?.categories.mappe === true;
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const m = locationSection.map;

  return (
    <div>
      <div className="group relative h-[280px] overflow-hidden rounded-lg border-2 border-flex-red bg-flex-black-deep md:h-[360px]">
        <Image
          src={m.image}
          alt={m.imageAlt}
          fill
          sizes="(min-width: 1024px) 560px, 100vw"
          className="object-cover"
        />
        {mapsAllowed ? (
          <iframe
            src={contacts.googleMaps.embed}
            title={m.iframeTitle}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            inert
            onLoad={() => setIframeLoaded(true)}
            className={`absolute inset-0 h-full w-full border-0 transition-opacity duration-500 ${
              iframeLoaded ? "opacity-100" : "opacity-0"
            }`}
          />
        ) : null}

        {/* Tutta la mappa è un link alle indicazioni (anche sopra l'iframe). */}
        <a
          href={contacts.googleMaps.directions}
          target="_blank"
          rel="noopener"
          aria-label={m.ariaLabel}
          data-track="directions"
          className="absolute inset-0 z-10 cursor-pointer bg-black/0 transition-colors duration-200 group-hover:bg-black/30"
        />

        {!mapsAllowed ? (
          <button
            type="button"
            onClick={grantMapsConsent}
            className="absolute right-3 top-3 z-20 inline-flex min-h-11 items-center gap-2 rounded-md bg-white px-3.5 text-sm font-semibold text-flex-black shadow-lg transition-colors hover:bg-flex-light"
          >
            <MapPinned className="size-4 text-flex-red" aria-hidden="true" />
            {m.loadInteractive}
          </button>
        ) : null}

        <a
          href={contacts.googleMaps.directions}
          target="_blank"
          rel="noopener"
          data-track="directions"
          className="btn-primary absolute bottom-8 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap shadow-[0_12px_30px_-10px_rgb(0_0_0/0.8)]"
        >
          {m.cta}
          <ArrowRight className="btn-arrow size-5" aria-hidden="true" />
        </a>

        {!mapsAllowed || !iframeLoaded ? (
          <span className="pointer-events-none absolute bottom-1 right-1.5 z-20 rounded-sm bg-black/60 px-1.5 py-0.5 text-[11px] leading-tight text-white/90">
            {m.attribution}
          </span>
        ) : null}
      </div>
      <p className="mt-3 text-sm text-flex-grey">{m.hint}</p>
    </div>
  );
}
