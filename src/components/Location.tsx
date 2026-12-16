import { Mail, MapPin, Phone } from "lucide-react";
import { contacts, locationSection } from "@/content";
import { HighlightTitle, SkewBars } from "./HighlightTitle";
import { WhatsAppIcon } from "./icons";
import { MapEmbed } from "./MapEmbed";
import { OpeningHours } from "./OpeningHours";

/** §4.9 Dove siamo e orari — due colonne (mappa a tutta larghezza sotto i contatti su mobile). */
export function Location() {
  return (
    <section className="bg-flex-black-deep py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6" data-reveal="">
        <SkewBars />
        <HighlightTitle title={locationSection.title} className="mt-4 text-4xl sm:text-5xl md:text-6xl" />
        <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className="flex items-start gap-3 text-lg font-semibold">
              <MapPin className="mt-1 size-5 shrink-0 text-flex-red" aria-hidden="true" />
              <span>{locationSection.address}</span>
            </p>
            <a
              href={contacts.googleMaps.directions}
              target="_blank"
              rel="noopener"
              data-track="directions"
              className="btn-primary mt-5 w-full sm:w-auto"
            >
              <MapPin className="size-5" aria-hidden="true" />
              {locationSection.directionsCta}
            </a>
            <div className="mt-10">
              <OpeningHours />
            </div>
            <ul className="mt-8 space-y-3 text-[1.0625rem]">
              <li>
                <a href={contacts.phone.href} className="inline-flex items-center gap-3 font-semibold hover:text-flex-red-light">
                  <Phone className="size-5 text-flex-red" aria-hidden="true" />
                  {contacts.phone.display}
                </a>
              </li>
              <li>
                <a
                  href={contacts.whatsapp.prefilledUrl}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center gap-3 font-semibold hover:text-flex-red-light"
                >
                  <WhatsAppIcon size={20} className="text-whatsapp" />
                  {locationSection.whatsappLabel}
                </a>
              </li>
              <li>
                <a href={contacts.email.href} className="inline-flex items-center gap-3 font-semibold break-all hover:text-flex-red-light">
                  <Mail className="size-5 shrink-0 text-flex-red" aria-hidden="true" />
                  {contacts.email.display}
                </a>
              </li>
            </ul>
          </div>
          <MapEmbed />
        </div>
      </div>
    </section>
  );
}
