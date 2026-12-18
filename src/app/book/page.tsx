import type { Metadata } from "next";
import { PageHero, Section } from "@/components/ui";
import { BookingForm } from "@/components/BookingForm";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Book an Appointment",
  description: `Request an appointment at ${site.name}. Our team will contact you to confirm.`,
};

export default function BookPage() {
  return (
    <>
      <PageHero
        title="Book an Appointment"
        intro="Send us a request with your preferred date and time. Our team will contact you to confirm."
      />
      <Section>
        <div className="grid gap-10 lg:grid-cols-3">
          <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-line sm:p-8 lg:col-span-2">
            <BookingForm />
          </div>
          <aside className="space-y-6">
            <div className="rounded-2xl bg-sky-50 p-6 ring-1 ring-line">
              <h2 className="font-display text-lg font-bold text-navy-900">How it works</h2>
              <ol className="mt-3 list-decimal space-y-2 pl-5 text-ink">
                <li>Send your request using this form.</li>
                <li>We receive it and check availability.</li>
                <li>We contact you to confirm or suggest another time.</li>
              </ol>
            </div>
            <div className="rounded-2xl bg-sky-50 p-6 ring-1 ring-line">
              <h2 className="font-display text-lg font-bold text-navy-900">Prefer to call?</h2>
              <p className="mt-2 text-ink">
                <a href={site.contact.phoneHref} className="font-semibold text-brand-700 underline">
                  {site.contact.phoneDisplay}
                </a>
              </p>
              <p className="mt-2 text-sm text-muted">
                In a dental emergency outside opening hours, please contact your local emergency services.
              </p>
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}
