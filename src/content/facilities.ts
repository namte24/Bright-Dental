// Clinic areas and equipment (brief section 4).
// Equipment entries are PLACEHOLDERS: list only equipment the clinic actually
// has, with correct names, and verify every technical claim before launch.

export type GalleryItem = { title: string; caption: string; photo?: string };

export const facilities: GalleryItem[] = [
  { title: "Entrance", caption: "Exterior and entrance, so you can recognise the clinic on arrival." },
  { title: "Reception", caption: "Our reception team will welcome you and help with appointments." },
  { title: "Waiting area", caption: "A calm, comfortable space before your appointment." },
  { title: "Treatment rooms", caption: "Clean, well-equipped rooms for examinations and procedures." },
  { title: "Dental chairs", caption: "Comfortable, adjustable chairs for your care." },
  { title: "Sterilisation area", caption: "Dedicated area for cleaning and sterilising instruments." },
];

export const equipment: GalleryItem[] = [
  { title: "[Equipment name]", caption: "Short, accurate explanation of what it is used for." },
  { title: "[Equipment name]", caption: "Short, accurate explanation of what it is used for." },
  { title: "[Equipment name]", caption: "Short, accurate explanation of what it is used for." },
];

export const accessibilityNote =
  "Accessibility and parking details to be confirmed by the clinic.";
