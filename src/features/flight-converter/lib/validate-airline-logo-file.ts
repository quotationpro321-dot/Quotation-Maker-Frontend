export const AIRLINE_LOGO_ACCEPT = "image/jpeg,image/png,image/webp";

const MAX_BYTES = 2 * 1024 * 1024;
const ALLOWED_MIME_TYPES: ReadonlySet<string> = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
]);

export function validateAirlineLogoFile(file: File): string | null {
  if (!ALLOWED_MIME_TYPES.has(file.type)) {
    return "Please choose a JPG, PNG, or WEBP image.";
  }
  if (file.size > MAX_BYTES) {
    return "Logo must be 2MB or smaller.";
  }
  return null;
}
