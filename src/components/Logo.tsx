import Link from "next/link";
import { site } from "@/content/site";

// TEMPORARY mark. Replace with the clinic's real logo file
// (public/images/logo.png or .svg) once supplied.
export function Logo({ inverted = false }: { inverted?: boolean }) {
  const text = inverted ? "text-white" : "text-navy-900";
  const sub = inverted ? "text-sky-100/80" : "text-muted";
  return (
    <Link href="/" className="flex items-center gap-3" aria-label={`${site.name} home`}>
      <svg viewBox="0 0 40 40" className="h-10 w-10 shrink-0" aria-hidden="true">
        <rect width="40" height="40" rx="10" className={inverted ? "fill-white/10" : "fill-sky-100"} />
        <path
          d="M13 11c-3 0-5 2.5-5 6 0 4 2 6 3 10 .7 2.8 1.5 5 3 5s2-2.5 2.5-5c.4-2 1.3-3 3.5-3s3.1 1 3.5 3c.5 2.5 1 5 2.5 5s2.3-2.2 3-5c1-4 3-6 3-10 0-3.5-2-6-5-6-2.5 0-4 1.5-7 1.5S15.5 11 13 11Z"
          className={inverted ? "fill-white" : "fill-brand-600"}
        />
        <path d="M19 15h2v-2h2v2h2v2h-2v2h-2v-2h-2z" className={inverted ? "fill-navy-900" : "fill-white"} />
      </svg>
      <span className="leading-tight">
        <span className={`block font-display text-lg font-extrabold tracking-tight ${text}`}>
          {site.name.toUpperCase()}
        </span>
        <span className={`block text-[11px] font-medium uppercase tracking-wide ${sub}`}>
          Maxillofacial &amp; Implant Centre
        </span>
      </span>
    </Link>
  );
}
