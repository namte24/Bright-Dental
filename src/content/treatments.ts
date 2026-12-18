// Treatments from the brief (section 3). Draft copy, written to be
// patient-friendly and to avoid promising outcomes. The clinic must confirm
// which services are offered and approve all wording before launch.

export type Treatment = {
  slug: string;
  name: string;
  short: string; // card summary
  intro: string;
  whoFor: string[];
  process: string[];
  benefits: string[];
  limitations: string[];
  aftercare: string[];
  note?: string; // highlighted notice, e.g. implant suitability
  featured: boolean;
};

export const treatments: Treatment[] = [
  {
    slug: "general-dentistry",
    name: "General Dentistry",
    short: "Check-ups, consultations and advice to keep your mouth healthy.",
    intro:
      "Regular check-ups help find problems early, when they are usually simpler to treat. Your dentist examines your teeth, gums and mouth and talks you through anything they find.",
    whoFor: [
      "Anyone due for a routine check-up",
      "Patients with tooth pain, sensitivity or concerns",
      "New patients who would like an overall assessment",
    ],
    process: [
      "A short conversation about your dental and medical history",
      "Examination of teeth, gums and soft tissues",
      "X-rays only where clinically needed",
      "A clear explanation of findings and treatment options",
    ],
    benefits: [
      "Early detection of decay and gum disease",
      "Personalised advice for home care",
    ],
    limitations: [
      "A check-up identifies problems; further visits may be needed for treatment",
    ],
    aftercare: ["Follow the home-care advice given and book your next check-up as recommended"],
    featured: true,
  },
  {
    slug: "preventive-care",
    name: "Preventive Care",
    short: "Scaling, polishing and gum care to protect your smile.",
    intro:
      "Professional cleaning removes hardened plaque (tartar) that brushing cannot. Keeping gums healthy is one of the best ways to protect your teeth over the long term.",
    whoFor: [
      "Patients with tartar build-up or staining",
      "Patients with bleeding or swollen gums",
      "Anyone wanting to maintain healthy gums",
    ],
    process: [
      "Gum assessment",
      "Scaling to remove plaque and tartar",
      "Polishing to smooth tooth surfaces",
      "Tips on brushing and cleaning between teeth",
    ],
    benefits: ["Healthier gums", "Fresher mouth", "Lower risk of gum disease"],
    limitations: [
      "Some sensitivity can occur for a short time",
      "Advanced gum disease may need further treatment",
    ],
    aftercare: ["Keep up daily brushing and cleaning between teeth", "Attend regular hygiene visits"],
    featured: true,
  },
  {
    slug: "fillings-and-restorations",
    name: "Fillings & Restorations",
    short: "Tooth-coloured fillings and repair of damaged teeth.",
    intro:
      "When a tooth is affected by decay or damage, a restoration can rebuild its shape and function. Tooth-coloured materials can blend with your natural teeth.",
    whoFor: ["Teeth with decay", "Chipped, cracked or worn teeth", "Old fillings that need replacing"],
    process: [
      "Numbing the area if needed",
      "Removing decay or damaged tooth structure",
      "Placing and shaping the filling material",
      "Checking your bite and polishing",
    ],
    benefits: ["Restores tooth function", "Natural-looking result with tooth-coloured materials"],
    limitations: [
      "Large restorations may need a crown instead",
      "Fillings can wear over time and may need replacing",
    ],
    aftercare: ["Avoid chewing until numbness wears off", "Contact us if your bite feels uneven"],
    featured: true,
  },
  {
    slug: "root-canal-treatment",
    name: "Root Canal Treatment",
    short: "Treating infection inside the tooth to help save it.",
    intro:
      "Root canal treatment removes infected or inflamed tissue from inside a tooth, then cleans and seals it. It is often an option to keep a tooth that might otherwise need removing.",
    whoFor: [
      "Teeth with deep decay reaching the nerve",
      "Teeth with infection or abscess",
      "Persistent tooth pain, as assessed by your dentist",
    ],
    process: [
      "Assessment and X-rays",
      "Numbing the tooth",
      "Cleaning and shaping the root canals",
      "Filling and sealing the canals",
      "Restoring the tooth, often with a crown",
    ],
    benefits: ["Can relieve pain from infection", "Can allow you to keep your natural tooth"],
    limitations: [
      "More than one visit may be needed",
      "Success depends on the tooth's condition; your dentist will explain your options",
    ],
    aftercare: [
      "Some tenderness for a few days is common",
      "Avoid chewing hard foods on the tooth until it is fully restored",
    ],
    featured: true,
  },
  {
    slug: "extractions",
    name: "Extractions",
    short: "Careful assessment and removal of teeth when needed.",
    intro:
      "Sometimes removing a tooth is the most appropriate option, for example when it is severely damaged or causing problems. Your dentist will assess the tooth and discuss alternatives first.",
    whoFor: [
      "Severely damaged or decayed teeth",
      "Problematic wisdom teeth",
      "Teeth affected by advanced gum disease",
    ],
    process: [
      "Assessment and X-rays",
      "Local anaesthetic to numb the area",
      "Removal of the tooth",
      "Aftercare instructions and follow-up if needed",
    ],
    benefits: ["Can relieve pain and stop infection spreading"],
    limitations: [
      "A gap may need replacing, for example with an implant, bridge or denture",
      "Some swelling and discomfort is normal while healing",
    ],
    aftercare: [
      "Do not rinse vigorously for the first 24 hours",
      "Avoid smoking and drinking through a straw",
      "Contact us if bleeding or pain gets worse",
    ],
    featured: false,
  },
  {
    slug: "dental-implants",
    name: "Dental Implants",
    short: "Replacing missing teeth with a fixed, natural-looking option.",
    intro:
      "A dental implant is a small post placed in the jawbone that supports a replacement tooth, bridge or denture. Implant treatment starts with a consultation to find out whether it is right for you.",
    whoFor: [
      "Adults with one or more missing teeth",
      "Patients looking for an alternative to removable dentures",
    ],
    process: [
      "Consultation and discussion of your goals",
      "Suitability assessment, including any required scans or investigations",
      "Treatment plan explaining steps, timeline and costs",
      "Implant placement",
      "Healing period",
      "Fitting of the final tooth, bridge or denture",
      "Follow-up and maintenance visits",
    ],
    benefits: [
      "Fixed replacement that does not rely on neighbouring teeth",
      "Can help with chewing and confidence",
    ],
    limitations: [
      "Treatment takes several months from start to finish",
      "Not everyone is suitable; bone and general health are assessed",
      "Implants need good oral hygiene and regular check-ups",
    ],
    aftercare: [
      "Follow post-operative instructions closely",
      "Clean around implants as shown by your dentist",
      "Attend all follow-up visits",
    ],
    note:
      "Suitability for dental implants depends on an individual clinical assessment and any required investigations. Your dentist will discuss whether implants are right for you.",
    featured: true,
  },
];

export function getTreatment(slug: string) {
  return treatments.find((t) => t.slug === slug);
}
