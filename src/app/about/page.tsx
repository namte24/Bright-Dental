import type { Metadata } from "next";
import { PageHero, PhotoPlaceholder, Section, SectionHeading } from "@/components/ui";
import { BookingCta } from "@/components/blocks";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description: `About ${site.fullName}: our clinic, our approach and how we care for patients.`,
};

export default function AboutPage() {
  return (
    <>
      <PageHero title={`About ${site.name}`} intro={site.tagline} />
      <Section>
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="space-y-4 text-lg text-ink">
            <SectionHeading title="Welcome to our clinic" />
            {/* PLACEHOLDER copy: replace with the clinic's approved introduction. */}
            <p>
              {site.fullName} provides general and specialist dental care, with a particular focus on
              dental implants and maxillofacial treatment.
            </p>
            <p>
              Our aim is simple: careful treatment, clear explanations and a calm, comfortable visit.
              We take time to understand your concerns and talk you through your options before any
              treatment begins.
            </p>
            <p className="rounded-xl bg-sky-50 p-4 text-base text-muted ring-1 ring-line">
              Clinic history, founding year and mission statement to be supplied by the clinic.
            </p>
          </div>
          <PhotoPlaceholder label="Clinic exterior / entrance" className="aspect-[4/3]" />
        </div>
      </Section>
      <Section tone="sky">
        <SectionHeading title="Our approach" />
        <ul className="grid gap-6 md:grid-cols-3">
          {[
            ["Listen first", "We start by understanding your concerns, history and goals."],
            ["Explain clearly", "We describe options, benefits, limitations and costs in plain language."],
            ["Follow through", "We support you with aftercare and follow-up appointments."],
          ].map(([t, b]) => (
            <li key={t} className="rounded-2xl bg-white p-6 ring-1 ring-line">
              <h3 className="font-display text-lg font-bold text-navy-900">{t}</h3>
              <p className="mt-2 text-muted">{b}</p>
            </li>
          ))}
        </ul>
      </Section>
      <Section><BookingCta /></Section>
    </>
  );
}
