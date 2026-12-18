import type { Metadata } from "next";
import { PageHero, Section } from "@/components/ui";
import { BookingCta, FindUs } from "@/components/blocks";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact & Directions",
  description: `Address, phone number, opening hours and directions for ${site.fullName}.`,
};

export default function ContactPage() {
  return (
    <>
      <PageHero title="Contact & Directions" intro="Call, message or visit us. We're happy to help." />
      <Section>
        <FindUs />
        <p className="mt-8 text-muted">
          Email:{" "}
          <a className="font-semibold text-brand-700 underline" href={`mailto:${site.contact.email}`}>
            {site.contact.email}
          </a>
        </p>
      </Section>
      <Section tone="sky"><BookingCta /></Section>
    </>
  );
}
