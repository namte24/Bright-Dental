import Link from "next/link";
import { Logo } from "./Logo";
import { nav, site } from "@/content/site";

export function Footer() {
  return (
    <footer className="bg-navy-950 text-sky-100">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-4">
        <div className="md:col-span-1">
          <Logo inverted />
          <p className="mt-4 text-sm text-sky-100/80">{site.fullName}</p>
        </div>

        <div>
          <h2 className="mb-3 font-display text-sm font-bold uppercase tracking-wider text-white">Visit us</h2>
          <address className="text-sm not-italic leading-relaxed">
            {site.contact.addressLines.map((l) => (
              <span key={l} className="block">{l}</span>
            ))}
            <span className="mt-1 block text-sky-100/70">{site.contact.landmark}</span>
          </address>
          <p className="mt-3 text-sm">
            <a className="hover:underline" href={site.contact.phoneHref}>{site.contact.phoneDisplay}</a>
            <br />
            <a className="hover:underline" href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
          </p>
        </div>

        <div>
          <h2 className="mb-3 font-display text-sm font-bold uppercase tracking-wider text-white">Opening hours</h2>
          <dl className="space-y-1 text-sm">
            {site.hours.map((h) => (
              <div key={h.days} className="flex justify-between gap-4">
                <dt>{h.days}</dt>
                <dd className="text-sky-100/80">{h.time}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-2 text-xs text-sky-100/60">{site.hoursNote}</p>
        </div>

        <div>
          <h2 className="mb-3 font-display text-sm font-bold uppercase tracking-wider text-white">Explore</h2>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm md:grid-cols-1">
            {nav.map((n) => (
              <li key={n.href}><Link className="hover:underline" href={n.href}>{n.label}</Link></li>
            ))}
            <li><Link className="hover:underline" href="/book">Book an Appointment</Link></li>
            <li><Link className="hover:underline" href="/privacy">Privacy Notice</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-6 text-xs text-sky-100/60 sm:flex-row sm:justify-between sm:px-8">
          <p>© {site.fullName}</p>
          {site.social.length > 0 && (
            <p className="flex gap-4">
              {site.social.map((s) => (
                <a key={s.href} href={s.href} className="hover:underline" target="_blank" rel="noopener noreferrer">{s.label}</a>
              ))}
            </p>
          )}
          <p>Information on this site is general and not a substitute for a clinical assessment.</p>
        </div>
      </div>
    </footer>
  );
}
