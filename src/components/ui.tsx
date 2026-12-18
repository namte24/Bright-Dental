import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "light" | "outlineLight";

const variants: Record<Variant, string> = {
  primary: "bg-brand-600 text-white hover:bg-brand-700 shadow-sm",
  secondary: "border border-brand-600 text-brand-700 hover:bg-sky-50",
  light: "bg-white text-navy-900 hover:bg-sky-100",
  outlineLight: "border border-white/40 text-white hover:bg-white/10", // on dark backgrounds
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
}) {
  const cls = `inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors ${variants[variant]} ${className}`;
  // External / protocol links (tel:, https:) use a plain anchor.
  if (/^(https?:|tel:|mailto:)/.test(href)) {
    const external = href.startsWith("http");
    return (
      <a href={href} className={cls} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function Section({
  children,
  className = "",
  tone = "white",
  id,
}: {
  children: ReactNode;
  className?: string;
  tone?: "white" | "sky";
  id?: string;
}) {
  return (
    <section id={id} className={`py-16 sm:py-20 ${tone === "sky" ? "bg-sky-50" : "bg-white"} ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  center = false,
  link,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  center?: boolean;
  /** Optional "see more" link shown to the right of the heading. */
  link?: { href: string; label: string };
}) {
  const heading = (
    <div className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && (
        <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-brand-600">{eyebrow}</p>
      )}
      <h2 className="font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">{title}</h2>
      {intro && <p className="mt-4 text-lg text-muted">{intro}</p>}
    </div>
  );
  if (!link) return <div className="mb-10">{heading}</div>;
  return (
    <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
      {heading}
      <Link href={link.href} className="text-sm font-semibold text-brand-700 hover:text-navy-900">
        {link.label} <span aria-hidden="true">→</span>
      </Link>
    </div>
  );
}

export function PageHero({
  title,
  intro,
  breadcrumb,
  children,
}: {
  title: string;
  intro?: string;
  /** Parent page link, shown as "Parent / Title". */
  breadcrumb?: { href: string; label: string };
  /** Optional actions (buttons) under the intro. */
  children?: ReactNode;
}) {
  return (
    <div className="bg-gradient-to-br from-navy-900 to-brand-700 text-white">
      <Container className="py-14 sm:py-20">
        {breadcrumb && (
          <nav aria-label="Breadcrumb" className="mb-4 text-sm text-sky-100">
            <Link href={breadcrumb.href} className="hover:underline">{breadcrumb.label}</Link>
            <span aria-hidden="true"> / </span>
            <span aria-current="page">{title}</span>
          </nav>
        )}
        <h1 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">{title}</h1>
        {intro && <p className="mt-4 max-w-2xl text-lg text-sky-100">{intro}</p>}
        {children && <div className="mt-6 flex flex-wrap gap-3">{children}</div>}
      </Container>
    </div>
  );
}

// Stand-in for real photography until the clinic supplies images.
const placeholderTones = {
  light: { box: "from-sky-100 to-sky-50 ring-line", icon: "text-brand-500", label: "text-navy-800", sub: "text-muted" },
  dark: { box: "from-white/15 to-white/5 ring-white/20", icon: "text-sky-100", label: "text-white", sub: "text-sky-100" },
};

export function PhotoPlaceholder({
  label,
  className = "",
  tone = "light",
  framed = true,
}: {
  label: string;
  className?: string;
  /** "dark" for use on the navy gradient backgrounds. */
  tone?: keyof typeof placeholderTones;
  /** false when the placeholder sits flush inside a card that has its own frame. */
  framed?: boolean;
}) {
  const t = placeholderTones[tone];
  return (
    <div
      role="img"
      aria-label={`${label} (photo coming soon)`}
      className={`flex items-center justify-center bg-gradient-to-br text-center ${t.box} ${framed ? "rounded-2xl ring-1" : ""} ${className}`}
    >
      <div className="px-4">
        <svg viewBox="0 0 24 24" className={`mx-auto mb-2 h-8 w-8 ${t.icon}`} fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path d="M3 7a2 2 0 0 1 2-2h2l1.5-2h7L17 5h2a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <circle cx="12" cy="12.5" r="3.5" />
        </svg>
        <p className={`text-sm font-medium ${t.label}`}>{label}</p>
        <p className={`text-xs ${t.sub}`}>Photo coming soon</p>
      </div>
    </div>
  );
}
