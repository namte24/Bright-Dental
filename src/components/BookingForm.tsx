"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { requestAppointment } from "@/app/book/actions";
import { timeRanges, visitReasons, type BookingField, type BookingState, type FieldErrors } from "@/lib/booking-options";
import { site } from "@/content/site";

const initial: BookingState = { status: "idle" };

const input =
  "mt-1 block w-full rounded-xl border border-line bg-white px-4 py-3 text-base text-ink shadow-sm placeholder:text-muted/70 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/30 aria-[invalid=true]:border-red-600";

function Err({ name, errs }: { name: BookingField; errs: FieldErrors }) {
  return errs[name] ? (
    <p id={`bk-${name}-err`} className="mt-1 text-sm text-red-700">{errs[name]}</p>
  ) : null;
}

function Label({ name, children, optional }: { name: BookingField; children: string; optional?: boolean }) {
  return (
    <label htmlFor={`bk-${name}`} className="text-sm font-semibold text-navy-900">
      {children}
      {optional ? (
        <span className="font-normal text-muted"> (optional)</span>
      ) : (
        <span className="text-red-700" aria-hidden="true"> *</span>
      )}
    </label>
  );
}

export function BookingForm() {
  const [state, action, pending] = useActionState(requestAppointment, initial);
  const v = state.status === "error" ? state.values : {};
  const errs: FieldErrors = state.status === "error" ? state.fieldErrors : {};
  const [reason, setReason] = useState(v.reason ?? "");

  if (state.status === "success") {
    return (
      <div role="status" className="rounded-2xl bg-sky-50 p-8 ring-1 ring-line">
        <h2 className="font-display text-2xl font-bold text-navy-900">Request received</h2>
        <p className="mt-3 text-ink">
          Thank you{state.name ? `, ${state.name}` : ""}. We have received your appointment request
          {state.date ? ` for ${state.date} (${state.time})` : ""}.
        </p>
        <p className="mt-3 rounded-xl bg-white p-4 font-medium text-navy-900 ring-1 ring-line">
          Your appointment is <strong>not yet confirmed</strong>. Our team will contact you to confirm
          the time or suggest another one.
        </p>
        <p className="mt-3 text-sm text-muted">
          Need to speak to us sooner? Call{" "}
          <a className="font-semibold text-brand-700 underline" href={site.contact.phoneHref}>
            {site.contact.phoneDisplay}
          </a>
          .
        </p>
      </div>
    );
  }

  // Shared props for every input: id/name, invalid state, and descriptions
  // (an optional hint plus the error message when there is one).
  const field = (name: BookingField, hintId?: string) => ({
    id: `bk-${name}`,
    name,
    "aria-invalid": errs[name] ? true : undefined,
    "aria-describedby": [hintId, errs[name] && `bk-${name}-err`].filter(Boolean).join(" ") || undefined,
  });

  return (
    <form action={action} noValidate className="space-y-5" aria-describedby="bk-intro">
      <p id="bk-intro" className="text-sm text-muted">
        Fields marked <span className="text-red-700">*</span> are required. This sends a request; we will contact you to confirm.
      </p>

      {state.status === "error" && (
        <div role="alert" className="rounded-xl bg-red-50 p-4 text-sm font-medium text-red-800 ring-1 ring-red-200">
          {state.message}
        </div>
      )}

      {/* Honeypot (hidden from people and assistive tech) */}
      <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label>Company<input type="text" name="company" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label name="name">Full name</Label>
          <input {...field("name")} type="text" autoComplete="name" required defaultValue={v.name} className={input} />
          <Err name="name" errs={errs} />
        </div>
        <div>
          <Label name="phone">Phone number</Label>
          <input {...field("phone")} type="tel" autoComplete="tel" inputMode="tel" required defaultValue={v.phone} className={input} />
          <Err name="phone" errs={errs} />
        </div>
        <div>
          <Label name="email" optional>Email</Label>
          <input {...field("email")} type="email" autoComplete="email" defaultValue={v.email} className={input} />
          <Err name="email" errs={errs} />
        </div>
        <div>
          <Label name="patientType" optional>New or existing patient?</Label>
          <select {...field("patientType")} defaultValue={v.patientType ?? ""} className={input}>
            <option value="">Prefer not to say</option>
            <option value="new">New patient</option>
            <option value="existing">Existing patient</option>
          </select>
        </div>
        <div>
          <Label name="date">Preferred date</Label>
          <input {...field("date")} type="date" required defaultValue={v.date} className={input} />
          <Err name="date" errs={errs} />
        </div>
        <div>
          <Label name="time">Preferred time</Label>
          <select {...field("time")} required defaultValue={v.time ?? ""} className={input}>
            <option value="" disabled>Choose a time range</option>
            {timeRanges.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
          <Err name="time" errs={errs} />
        </div>
        <div className="sm:col-span-2">
          <Label name="reason">Treatment or reason for visit</Label>
          <select
            {...field("reason")}
            required
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            className={input}
          >
            <option value="" disabled>Choose a reason</option>
            {visitReasons.map((r) => <option key={r} value={r}>{r}</option>)}
          </select>
          <Err name="reason" errs={errs} />
        </div>
        {reason === "Other" && (
          <div className="sm:col-span-2">
            <Label name="reasonOther">Please tell us what the visit is for</Label>
            <input {...field("reasonOther")} type="text" maxLength={200} defaultValue={v.reasonOther} className={input} />
            <Err name="reasonOther" errs={errs} />
          </div>
        )}
        <div className="sm:col-span-2">
          <Label name="note" optional>Short note</Label>
          <textarea {...field("note", "bk-note-hint")} rows={3} maxLength={500} defaultValue={v.note} className={input} />
          <p id="bk-note-hint" className="mt-1 text-xs text-muted">
            Please don&apos;t include sensitive medical details here. We&apos;ll discuss your health in person.
          </p>
          <Err name="note" errs={errs} />
        </div>
      </div>

      <div>
        <label className="flex items-start gap-3 text-sm text-ink">
          <input
            {...field("consent")}
            type="checkbox"
            required
            defaultChecked={v.consent === "on"}
            className="mt-0.5 h-5 w-5 shrink-0 rounded border-line accent-brand-600"
          />
          <span>
            I agree that {site.name} may use these details to contact me about my appointment, as described in the{" "}
            <Link href="/privacy" className="font-semibold text-brand-700 underline">privacy notice</Link>.
          </span>
        </label>
        <Err name="consent" errs={errs} />
      </div>

      <button
        type="submit"
        disabled={pending}
        className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-brand-600 px-8 py-3 text-base font-semibold text-white shadow-sm transition-colors hover:bg-brand-700 disabled:opacity-60 sm:w-auto"
      >
        {pending ? "Sending…" : "Request Appointment"}
      </button>
    </form>
  );
}
