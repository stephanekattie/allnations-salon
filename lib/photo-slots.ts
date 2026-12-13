/** Places on the website where a photo can go. Mariam picks one per photo under Admin → Photos. */
export type PhotoSlot = { id: string; label: string; multiple?: boolean };

export const PHOTO_SLOTS: PhotoSlot[] = [
  { id: "home.hero", label: "Home: big photo at the top" },
  { id: "home.kids", label: "Home: kids section" },
  { id: "home.portrait", label: "Home: portrait of Mariam" },
  { id: "about.portrait", label: "About us: portrait of Mariam" },
  { id: "about.salon", label: "About us: salon photos (up to 3)", multiple: true },
  { id: "braids.hero", label: "Braids page: top photo" },
  { id: "braids.gallery", label: "Braids page: “Our work” (up to 4)", multiple: true },
];

export const PHOTO_BUCKET = "photos";

/** Public URL of a photo in Supabase Storage. */
export function photoUrl(storagePath: string): string {
  const base = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
  const path = storagePath.split("/").map(encodeURIComponent).join("/");
  return `${base}/storage/v1/object/public/${PHOTO_BUCKET}/${path}`;
}
