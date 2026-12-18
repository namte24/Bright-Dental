import type { Metadata } from "next";
import { PageHero, Section, SectionHeading } from "@/components/ui";
import { BookingCta, Gallery } from "@/components/blocks";
import { accessibilityNote, equipment, facilities } from "@/content/facilities";

export const metadata: Metadata = {
  title: "Clinic & Technology",
  description: "See inside Bright Dental: reception, treatment rooms, sterilisation area and dental equipment.",
};

export default function ClinicTechnologyPage() {
  return (
    <>
      <PageHero
        title="Clinic & Technology"
        intro="Take a look inside our clinic before your visit."
      />
      <Section>
        <SectionHeading title="Our facilities" />
        <Gallery items={facilities} />
        <p className="mt-8 rounded-xl bg-sky-50 p-4 text-muted ring-1 ring-line">{accessibilityNote}</p>
      </Section>
      <Section tone="sky">
        <SectionHeading
          title="Equipment"
          intro="The equipment we use in your care, and what each item is for."
        />
        <Gallery items={equipment} />
      </Section>
      <Section><BookingCta /></Section>
    </>
  );
}
