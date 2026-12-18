import type { Metadata } from "next";
import { PageHero, Section } from "@/components/ui";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy Notice",
  description: `How ${site.name} handles information sent through this website.`,
};

// DRAFT: must be reviewed by the clinic against local data-protection law before launch.
export default function PrivacyPage() {
  return (
    <>
      <PageHero title="Privacy Notice" />
      <Section>
        <div className="max-w-3xl space-y-6 text-ink [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-navy-900">
          <p className="rounded-xl bg-sky-50 p-4 text-sm text-muted ring-1 ring-line">
            Draft notice. To be reviewed and approved by the clinic before the website goes live.
          </p>
          <h2>What we collect</h2>
          <p>
            When you request an appointment we collect your name, phone number, and optionally your email
            address, preferred date and time, reason for visit, whether you are a new or existing patient, and
            any short note you add.
          </p>
          <h2>Why we use it</h2>
          <p>
            We use these details only to contact you about your appointment request. We do not use them for
            marketing and we do not sell them.
          </p>
          <h2>Please don&apos;t send sensitive medical details</h2>
          <p>
            The form is not intended for medical history. We will discuss your health with you in person.
          </p>
          <h2>How long we keep it</h2>
          <p>Retention period to be confirmed by the clinic.</p>
          <h2>Contact</h2>
          <p>
            Questions about your information? Contact {site.fullName} at{" "}
            <a className="font-semibold text-brand-700 underline" href={`mailto:${site.contact.email}`}>
              {site.contact.email}
            </a>{" "}
            or {site.contact.phoneDisplay}.
          </p>
        </div>
      </Section>
    </>
  );
}
