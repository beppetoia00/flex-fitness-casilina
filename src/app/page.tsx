import type { Metadata } from "next";
import { business, contacts, openingHours } from "@/content";
import { getSiteUrl } from "@/lib/site";
import { Faq } from "@/components/Faq";
import { FinalCta } from "@/components/FinalCta";
import { Guarantee } from "@/components/Guarantee";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { Location } from "@/components/Location";
import { MobileBar } from "@/components/MobileBar";
import { Offer } from "@/components/Offer";
import { PageEnhancements } from "@/components/PageEnhancements";
import { PainPoints } from "@/components/PainPoints";
import { Reviews } from "@/components/Reviews";
import { Services } from "@/components/Services";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

/** §8 JSON-LD ExerciseGym — senza aggregateRating/review (Google non le accetta dal sito dell'attività). */
function gymJsonLd() {
  const url = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "ExerciseGym",
    "@id": `${url}/#palestra`,
    name: business.name,
    legalName: business.legalName,
    vatID: `IT${business.vatNumber}`,
    url: `${url}/`,
    logo: `${url}/logo-flex-fitness.png`,
    image: `${url}/logo-flex-fitness.png`,
    telephone: contacts.phone.international,
    email: contacts.email.display,
    address: {
      "@type": "PostalAddress",
      streetAddress: business.address.street,
      postalCode: business.address.postalCode,
      addressLocality: business.address.city,
      addressRegion: business.address.province,
      addressCountry: business.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: business.geo.lat,
      longitude: business.geo.lng,
    },
    hasMap: contacts.googleMaps.listing,
    sameAs: [contacts.instagram.url, contacts.googleMaps.listing],
    openingHoursSpecification: openingHours.map((row) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: row.schemaDays.map((d) => `https://schema.org/${d}`),
      opens: row.opens,
      closes: row.closes,
    })),
  };
}

export default function Home() {
  return (
    <>
      <Header variant="landing" />
      <main>
        <Hero />
        <PainPoints />
        <Services />
        <Offer />
        <HowItWorks />
        <Guarantee />
        <Reviews />
        <Location />
        <Faq />
        <FinalCta />
      </main>
      <MobileBar />
      <PageEnhancements />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(gymJsonLd()).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
