// PLACEHOLDER team. Replace with real names, qualifications, roles and bios
// supplied by the clinic. Add `photo` paths (under /public/images/team/) when
// professional headshots are available.

export type TeamMember = {
  name: string;
  role: string;
  qualifications: string;
  focus: string[];
  bio: string;
  languages?: string[];
  photo?: string;
};

export const team: TeamMember[] = [
  {
    name: "Dr. [Name to be confirmed]",
    role: "Oral & Maxillofacial Surgeon",
    qualifications: "Qualifications to be confirmed",
    focus: ["Dental implants", "Oral surgery", "Extractions"],
    bio: "Short biography to be supplied by the clinic.",
  },
  {
    name: "Dr. [Name to be confirmed]",
    role: "Dental Surgeon",
    qualifications: "Qualifications to be confirmed",
    focus: ["General dentistry", "Restorations", "Root canal treatment"],
    bio: "Short biography to be supplied by the clinic.",
  },
  {
    name: "[Name to be confirmed]",
    role: "Dental Hygienist / Assistant",
    qualifications: "Qualifications to be confirmed",
    focus: ["Preventive care", "Patient support"],
    bio: "Short biography to be supplied by the clinic.",
  },
];
