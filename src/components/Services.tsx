import Image from "next/image";
import { Apple, Coffee, Dumbbell, HeartPulse, ShowerHead, UserCheck, UserRound, Users } from "lucide-react";
import { form, gallery, services, type ServiceIcon } from "@/content";
import { HighlightTitle, SkewBars } from "./HighlightTitle";

const ICONS: Record<ServiceIcon, typeof Dumbbell> = {
  dumbbell: Dumbbell,
  instructor: UserCheck,
  group: Users,
  personal: UserRound,
  nutrition: Apple,
  coffee: Coffee,
  cardio: HeartPulse,
  shower: ShowerHead,
};

/** §4.4 "Cosa trovi da Flex Fitness" — fondo nero profondo. Solo i servizi con `enabled: true`. */
export function Services() {
  const items = services.items.filter((s) => s.enabled);
  return (
    <section className="bg-flex-black-deep py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6" data-reveal="">
        <SkewBars />
        <HighlightTitle title={services.title} className="mt-4 max-w-4xl text-4xl sm:text-5xl md:text-6xl" />
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((s) => {
            const Icon = ICONS[s.icon];
            return (
              <li
                key={s.name}
                className="group rounded-lg border border-white/10 bg-flex-black p-6 transition-colors hover:border-flex-red/60"
              >
                <span className="inline-flex size-12 items-center justify-center rounded-md bg-flex-red">
                  <Icon className="size-6 text-white" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-title text-[1.6rem] text-white">{s.name}</h3>
                <p className="mt-2 leading-relaxed text-white/80">{s.text}</p>
              </li>
            );
          })}
        </ul>

        {gallery.photos.length > 0 ? (
          <div className="mt-12">
            <h3 className="sr-only">{gallery.title}</h3>
            <ul className="carousel lg:!grid-cols-3">
              {gallery.photos.map((p) => (
                <li key={p.src} className="relative aspect-[4/3] overflow-hidden rounded-lg">
                  <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 33vw, 66vw" className="object-cover" />
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        <div className="mt-12 text-center">
          <a href={`#${form.anchor}`} className="btn-primary w-full sm:w-auto sm:px-10">
            {services.cta}
          </a>
        </div>
      </div>
    </section>
  );
}
