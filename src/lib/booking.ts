import "server-only";
import { z } from "zod";
import { timeRanges, visitReasons } from "./booking-options";

// Server-side validation for the appointment request (brief section 5).
// Form choices and shared types are in ./booking-options.ts.

const trimmed = z.string().trim();

export const bookingSchema = z
  .object({
    name: trimmed.min(2, "Please enter your name.").max(100),
    phone: trimmed
      .min(6, "Please enter a phone number we can reach you on.")
      .max(25)
      .regex(/^[+()\d\s-]+$/, "Please use digits, spaces, +, - or brackets only."),
    email: z.union([z.literal(""), trimmed.email("Please enter a valid email or leave it blank.").max(200)]),
    date: trimmed
      .regex(/^\d{4}-\d{2}-\d{2}$/, "Please choose a preferred date.")
      // Compared as YYYY-MM-DD strings (UTC). Runs per request, never at build time.
      .refine((d) => d >= new Date().toISOString().slice(0, 10), "Please choose today or a future date."),
    time: z.enum(timeRanges, { error: "Please choose a preferred time." }),
    reason: z.enum(visitReasons, { error: "Please choose a reason for your visit." }),
    reasonOther: trimmed.max(200).default(""),
    patientType: z.enum(["", "new", "existing"]).default(""),
    note: trimmed.max(500, "Please keep the note under 500 characters.").default(""),
    consent: z.literal("on", { error: "Please confirm you have read the privacy notice." }),
  })
  .refine((b) => b.reason !== "Other" || b.reasonOther.length > 0, {
    path: ["reasonOther"],
    message: "Please tell us briefly what the visit is for.",
  });

export type Booking = z.infer<typeof bookingSchema>;
