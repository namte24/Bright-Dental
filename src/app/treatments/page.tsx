import type { Metadata } from "next";
import { PageHero, Section } from "@/components/ui";
import { BookingCta, TreatmentCard } from "@/components/blocks";
import { treatments } from "@/content/treatments";

export const metadata: Metadata = {
  title: "Treatments",
  description:
    "General dentistry, preventive care, fillings, root canal treatment, extractions and dental implants at Bright Dental.",
};

export default function TreatmentsPage() {
  return (
    <>
      <PageHero
        title="Treatments"
        intro="Clear information about the treatments we offer. Your dentist will recommend what is right for you after an assessment."
      />
      <Section>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {treatments.map((t) => <TreatmentCard key={t.slug} t={t} />)}
        </div>
      </Section>
      <Section tone="sky"><BookingCta /></Section>
    </>
  );
}
