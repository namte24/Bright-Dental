import Link from "next/link";
import { PhotoPlaceholder, ButtonLink } from "./ui";
import type { Treatment } from "@/content/treatments";
import type { TeamMember } from "@/content/team";
import type { GalleryItem } from "@/content/facilities";
import { site } from "@/content/site";

export function TreatmentCard({ t }: { t: Treatment }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-line transition-shadow hover:shadow-lg">
      <PhotoPlaceholder label={t.name} className="aspect-[4/3]" framed={false} />
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-xl font-bold text-navy-900">{t.name}</h3>
        <p className="mt-2 flex-1 text-muted">{t.short}</p>
        <Link
          href={`/treatments/${t.slug}`}
          className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-700 hover:text-navy-900"
        >
          Learn more<span className="sr-only"> about {t.name}</span>
          <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">→</span>
        </Link>
      </div>
    </article>
  );
}

export function TeamCard({ m }: { m: TeamMember }) {
  return (
    <article className="overflow-hidden rounded-2xl bg-white ring-1 ring-line">
      <PhotoPlaceholder label={m.name} className="aspect-square" framed={false} />
      <div className="p-6">
        <h3 className="font-display text-lg font-bold text-navy-900">{m.name}</h3>
        <p className="text-sm font-semibold text-brand-700">{m.role}</p>
        <p className="mt-1 text-sm text-muted">{m.qualifications}</p>
        <ul className="mt-3 flex flex-wrap gap-2" aria-label="Areas of practice">
          {m.focus.map((f) => (
            <li key={f} className="rounded-full bg-sky-100 px-3 py-1 text-xs font-medium text-navy-800">{f}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export function Gallery({ items }: { items: GalleryItem[] }) {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((g, i) => (
        <li key={`${g.title}-${i}`}>
          <figure>
            <PhotoPlaceholder label={g.title} className="aspect-[4/3]" />
            <figcaption className="mt-3">
              <span className="block font-semibold text-navy-900">{g.title}</span>
              <span className="text-sm text-muted">{g.caption}</span>
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}

export function FindUs() {
  return (
    <div className="grid gap-8 lg:grid-cols-5">
      <div className="space-y-6 lg:col-span-2">
        <div>
          <h3 className="font-display text-lg font-bold text-navy-900">Address</h3>
          <address className="mt-2 not-italic text-ink">
            {site.contact.addressLines.map((l) => (
              <span key={l} className="block">{l}</span>
            ))}
          </address>
          <p className="mt-1 text-sm text-muted">{site.contact.landmark}</p>
        </div>
        <div>
          <h3 className="font-display text-lg font-bold text-navy-900">Opening hours</h3>
          <dl className="mt-2 space-y-1">
            {site.hours.map((h) => (
              <div key={h.days} className="flex justify-between gap-4 border-b border-line py-1">
                <dt>{h.days}</dt>
                <dd className="font-medium text-navy-900">{h.time}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-2 text-sm text-muted">{site.hoursNote}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href={site.contact.phoneHref}>Call the Clinic</ButtonLink>
          <ButtonLink href={site.contact.directionsHref} variant="secondary">Get Directions</ButtonLink>
          <ButtonLink href={site.contact.whatsappHref} variant="secondary">WhatsApp</ButtonLink>
        </div>
      </div>
      <div className="overflow-hidden rounded-2xl ring-1 ring-line lg:col-span-3">
        <iframe
          title={`Map showing the location of ${site.name}`}
          src={site.contact.mapEmbedSrc}
          className="h-80 w-full lg:h-full lg:min-h-96"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </div>
  );
}

export function BookingCta() {
  return (
    <div className="rounded-3xl bg-gradient-to-br from-navy-900 to-brand-700 px-6 py-12 text-center text-white sm:px-12">
      <h2 className="font-display text-3xl font-bold tracking-tight">Ready to book a visit?</h2>
      <p className="mx-auto mt-3 max-w-xl text-sky-100">
        Send us an appointment request and our team will contact you to confirm a time.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <ButtonLink href="/book" variant="light">Book an Appointment</ButtonLink>
        <ButtonLink href={site.contact.phoneHref} variant="outlineLight">
          Call {site.contact.phoneDisplay}
        </ButtonLink>
      </div>
    </div>
  );
}
