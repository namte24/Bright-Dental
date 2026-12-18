// Booking form choices and shared types. Safe to import from client components:
// it has no zod import. Validation rules live in ./booking.ts (server side).
import { treatments } from "@/content/treatments";

export const visitReasons = [
  ...treatments.map((t) => t.name),
  "Pain or emergency",
  "Other",
] as const;

export const timeRanges = [
  "Morning (9am – 12pm)",
  "Afternoon (12pm – 3pm)",
  "Late afternoon (3pm – 6pm)",
  "Any time",
] as const;

export const bookingFields = [
  "name",
  "phone",
  "email",
  "date",
  "time",
  "reason",
  "reasonOther",
  "patientType",
  "note",
  "consent",
] as const;

export type BookingField = (typeof bookingFields)[number];
export type FieldErrors = Partial<Record<BookingField, string>>;

export type BookingState =
  | { status: "idle" }
  | {
      status: "error";
      message: string;
      fieldErrors: FieldErrors;
      values: Partial<Record<BookingField, string>>;
    }
  | { status: "success"; name: string; date: string; time: string };
