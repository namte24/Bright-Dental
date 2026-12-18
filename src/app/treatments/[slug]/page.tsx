import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ButtonLink, Container, PageHero, PhotoPlaceholder } from "@/components/ui";
import { BookingCta } from "@/components/blocks";
import { getTreatment, treatments } from "@/content/treatments";
import { site } from "@/content/site";

// The whole page depends on the slug, so there is no useful shared App Shell.
// Pages are still prerendered via generateStaticParams; navigation just waits
// for the (static) page instead of showing a skeleton.
export const instant = false;

export function generateStaticParams() {
  return treatments.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: PageProps<"/treatments/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const t = getTreatment(slug);
  if (!t) return {};
  return { title: t.name, description: t.short };
}

function List({ title, items }: { title: string; items: string[] }) {
  if (!items.length) return null;
  return (
    <section>
      <h2 className="font-display text-2xl font-bold text-navy-900">{title}</h2>
      <ul className="mt-3 space-y-2">
        {items.map((i) => (
          <li key={i} className="flex gap-3 text-ink">
            <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rounded-full bg-brand-500" />
            {i}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default async function TreatmentPage({ params }: PageProps<"/treatments/[slug]">) {
  const { slug } = await params;
  const t = getTreatment(slug);
  if (!t) notFound();

  return (
    <>
      <PageHero title={t.name} intro={t.short} breadcrumb={{ href: "/treatments", label: "Treatments" }}>
        <ButtonLink href="/book" variant="light">Book a Consultation</ButtonLink>
        <ButtonLink href={site.contact.phoneHref} variant="outlineLight">Call the Clinic</ButtonLink>
      </PageHero>

      <Container className="grid gap-12 py-16 lg:grid-cols-3">
        <div className="space-y-10 lg:col-span-2">
          <p className="text-lg leading-relaxed text-ink">{t.intro}</p>
          {t.note && (
            <p className="rounded-2xl border-l-4 border-brand-600 bg-sky-50 p-5 font-medium text-navy-900">
              {t.note}
            </p>
          )}
          <List title="Who may need it" items={t.whoFor} />
          <List title="What to expect" items={t.process} />
          <List title="Benefits" items={t.benefits} />
          <List title="Things to know" items={t.limitations} />
          <List title="Aftercare" items={t.aftercare} />
          <p className="text-sm text-muted">
            This information is general. Your dentist will explain what applies to you after an assessment.
          </p>
        </div>
        <aside className="space-y-6">
          <PhotoPlaceholder label={t.name} className="aspect-[4/3]" />
          <div className="rounded-2xl bg-sky-50 p-6 ring-1 ring-line">
            <h2 className="font-display text-lg font-bold text-navy-900">Other treatments</h2>
            <ul className="mt-3 space-y-2">
              {treatments
                .filter((o) => o.slug !== t.slug)
                .map((o) => (
                  <li key={o.slug}>
                    <Link href={`/treatments/${o.slug}`} className="text-brand-700 hover:text-navy-900 hover:underline">
                      {o.name}
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
        </aside>
      </Container>

      <Container className="pb-16"><BookingCta /></Container>
    </>
  );
}
