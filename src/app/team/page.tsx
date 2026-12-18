import type { Metadata } from "next";
import { PageHero, PhotoPlaceholder, Section } from "@/components/ui";
import { BookingCta } from "@/components/blocks";
import { team } from "@/content/team";

export const metadata: Metadata = {
  title: "Our Team",
  description: "Meet the dentists and staff at Bright Dental: qualifications, roles and areas of practice.",
};

export default function TeamPage() {
  return (
    <>
      <PageHero title="Our Team" intro="The people who will look after you, from your first call to your follow-up visit." />
      <Section>
        <ul className="space-y-10">
          {team.map((m, i) => (
            <li key={i} className="grid gap-6 rounded-3xl bg-white p-6 ring-1 ring-line sm:grid-cols-3 sm:p-8">
              <PhotoPlaceholder label={m.name} className="aspect-square" />
              <div className="sm:col-span-2">
                <h2 className="font-display text-2xl font-bold text-navy-900">{m.name}</h2>
                <p className="font-semibold text-brand-700">{m.role}</p>
                <p className="mt-1 text-sm text-muted">{m.qualifications}</p>
                <p className="mt-4 text-ink">{m.bio}</p>
                <ul className="mt-4 flex flex-wrap gap-2" aria-label="Areas of practice">
                  {m.focus.map((f) => (
                    <li key={f} className="rounded-full bg-sky-100 px-3 py-1 text-xs font-medium text-navy-800">{f}</li>
                  ))}
                </ul>
                {m.languages && (
                  <p className="mt-3 text-sm text-muted">Languages: {m.languages.join(", ")}</p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </Section>
      <Section tone="sky"><BookingCta /></Section>
    </>
  );
}
