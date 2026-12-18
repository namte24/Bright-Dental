import { ButtonLink, Container } from "@/components/ui";

export default function NotFound() {
  return (
    <Container className="py-24 text-center">
      <h1 className="font-display text-4xl font-extrabold text-navy-900">Page not found</h1>
      <p className="mt-4 text-muted">Sorry, we couldn&apos;t find that page.</p>
      <div className="mt-8 flex justify-center gap-3">
        <ButtonLink href="/">Go to homepage</ButtonLink>
        <ButtonLink href="/book" variant="secondary">Book an Appointment</ButtonLink>
      </div>
    </Container>
  );
}
