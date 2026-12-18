// Single source of truth for clinic-wide details.
// Every value marked PLACEHOLDER must be confirmed by the clinic before launch.

export const site = {
  name: "Bright Dental",
  fullName: "Bright Dental Maxillofacial Clinic and Dental Implant Centre",
  tagline: "Maxillofacial Clinic and Dental Implant Centre",
  description:
    "Bright Dental is a maxillofacial clinic and dental implant centre offering general dentistry, preventive care, restorations, root canal treatment, extractions and dental implants.",
  // PLACEHOLDER: set to the real domain once purchased.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",

  contact: {
    // PLACEHOLDER values
    phoneDisplay: "+00 000 000 0000",
    phoneHref: "tel:+000000000000",
    whatsappHref: "https://wa.me/000000000000",
    email: "appointments@example.com",
    addressLines: ["Clinic street address", "Area / locality", "City, Postcode"],
    landmark: "Near [landmark to be confirmed]",
    // PLACEHOLDER: replace with the clinic's Google Maps embed + directions links.
    mapEmbedSrc:
      "https://www.google.com/maps?q=dental+clinic&output=embed",
    directionsHref: "https://www.google.com/maps/search/?api=1&query=dental+clinic",
  },

  // PLACEHOLDER hours
  hours: [
    { days: "Monday – Friday", time: "9:00 am – 6:00 pm" },
    { days: "Saturday", time: "9:00 am – 2:00 pm" },
    { days: "Sunday", time: "Closed" },
  ],
  hoursNote: "Hours may differ on public holidays. Please call ahead to confirm.",
  // Short line for the top strip of the header.
  hoursSummary: "Mon – Sat from 9:00 am",

  // PLACEHOLDER: add real links or leave empty to hide.
  social: [] as { label: string; href: string }[],
} as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/treatments", label: "Treatments" },
  { href: "/team", label: "Our Team" },
  { href: "/clinic-technology", label: "Clinic & Technology" },
  { href: "/contact", label: "Contact" },
] as const;
