import { ButtonLink, Container, PhotoPlaceholder, Section, SectionHeading } from "@/components/ui";
import { FindUs, Gallery, TeamCard, TreatmentCard } from "@/components/blocks";
import { BookingForm } from "@/components/BookingForm";
import { site } from "@/content/site";
import { treatments } from "@/content/treatments";
import { team } from "@/content/team";
import { facilities } from "@/content/facilities";

// Trust points must stay factual (brief §2.03). Confirm wording with the clinic.
const reasons = [
  {
    title: "Implant & maxillofacial focus",
    body: "A clinic dedicated to dental implants and maxillofacial care, alongside everyday dentistry.",
  },
  {
    title: "Experienced dental team",
    body: "Meet the dentists and staff who will look after you, with their qualifications listed openly.",
  },
  {
    title: "Modern, clean facilities",
    body: "Well-equipped treatment rooms and a dedicated sterilisation area.",
  },
  {
    title: "Clear, honest advice",
    body: "We explain your options, benefits and limitations so you can decide with confidence.",
  },
];

export default function Home() {
  const featured = treatments.filter((t) => t.featured).slice(0, 6);

  return (
    <>
      {/* 02 — Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-navy-950 via-navy-900 to-brand-700 text-white">
        <Container className="grid items-center gap-10 py-16 sm:py-24 lg:grid-cols-2">
          <div>
            <p className="mb-4 inline-block rounded-full bg-white/10 px-4 py-1 text-sm font-medium text-sky-100">
              {site.tagline}
            </p>
            <h1 className="font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Caring dentistry for a healthy, confident smile
            </h1>
            <p className="mt-5 max-w-xl text-lg text-sky-100">
              From routine check-ups to dental implants, our team provides careful, patient-focused
              treatment in a modern clinic.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/book" variant="light">Book an Appointment</ButtonLink>
              <ButtonLink href={site.contact.phoneHref} variant="outlineLight">Call the Clinic</ButtonLink>
            </div>
          </div>
          <PhotoPlaceholder label="Clinic / treatment room" tone="dark" className="aspect-[4/3] w-full" />
        </Container>
      </section>

      {/* 03 — Why choose us */}
      <Section>
        <SectionHeading eyebrow="Why choose us" title="Care you can trust" center />
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((r) => (
            <li key={r.title} className="rounded-2xl bg-sky-50 p-6 ring-1 ring-line">
              <h3 className="font-display text-lg font-bold text-navy-900">{r.title}</h3>
              <p className="mt-2 text-muted">{r.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* 04 — Featured treatments */}
      <Section tone="sky">
        <SectionHeading
          eyebrow="Treatments"
          title="Our services"
          intro="Explore the treatments we offer. Each page explains what to expect."
          link={{ href: "/treatments", label: "View all treatments" }}
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((t) => <TreatmentCard key={t.slug} t={t} />)}
        </div>
      </Section>

      {/* 05 — Meet the team */}
      <Section>
        <SectionHeading eyebrow="Our team" title="Meet the team" link={{ href: "/team", label: "Full team profiles" }} />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((m, i) => <TeamCard key={i} m={m} />)}
        </div>
      </Section>

      {/* 06 — Clinic gallery */}
      <Section tone="sky">
        <SectionHeading
          eyebrow="Clinic & technology"
          title="Inside our clinic"
          link={{ href: "/clinic-technology", label: "See facilities & equipment" }}
        />
        <Gallery items={facilities.slice(0, 3)} />
      </Section>

      {/* 07 — Find us */}
      <Section id="find-us">
        <SectionHeading eyebrow="Find us" title="Visit the clinic" />
        <FindUs />
      </Section>

      {/* 08 — Appointment request */}
      <Section tone="sky" id="book">
        <div className="grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <SectionHeading
              eyebrow="Appointments"
              title="Request an appointment"
              intro="Tell us when suits you. We'll contact you to confirm, usually by phone."
            />
          </div>
          <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-line sm:p-8 lg:col-span-3">
            <BookingForm />
          </div>
        </div>
      </Section>
    </>
  );
}
