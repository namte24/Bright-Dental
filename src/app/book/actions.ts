"use server";

import { bookingSchema } from "@/lib/booking";
import { bookingFields, type BookingField, type BookingState, type FieldErrors } from "@/lib/booking-options";
import { sendBookingAlert } from "@/lib/notify";
import { site } from "@/content/site";

type Values = Partial<Record<BookingField, string>>;

const failure = (values: Values, fieldErrors: FieldErrors, message = "Please check the highlighted fields."): BookingState => ({
  status: "error",
  message,
  fieldErrors,
  values,
});

export async function requestAppointment(_prev: BookingState, formData: FormData): Promise<BookingState> {
  const values: Values = {};
  for (const f of bookingFields) values[f] = String(formData.get(f) ?? "");

  // Honeypot: real people never see or fill this field. Pretend success.
  if (String(formData.get("company") ?? "").length > 0) {
    return { status: "success", name: "", date: "", time: "" };
  }

  const parsed = bookingSchema.safeParse(values);
  if (!parsed.success) {
    const fieldErrors: FieldErrors = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as BookingField;
      fieldErrors[key] ??= issue.message;
    }
    return failure(values, fieldErrors);
  }

  const booking = parsed.data;
  const delivered = await sendBookingAlert(booking);
  if (!delivered) {
    return failure(
      values,
      {},
      `Sorry, we couldn't send your request just now. Please call us on ${site.contact.phoneDisplay}.`,
    );
  }

  return { status: "success", name: booking.name, date: booking.date, time: booking.time };
}
