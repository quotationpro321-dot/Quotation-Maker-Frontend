import { UMRAH_HOTEL_NOTES } from "@/features/quotations/calculator/lib/quotation-classic-umrah-copy";

const NOTE_BG = "#fff8ec";
const NOTE_BORDER = "#ead7a4";
const NOTE_ACCENT = "#f5a623";

/** Cream callout under hotel cards — short orange pill on the left. */
export function ClassicUmrahHotelNotes() {
  return (
    <div
      className="my-2 flex items-center gap-3 rounded border px-3 py-2.5"
      style={{
        backgroundColor: NOTE_BG,
        borderColor: NOTE_BORDER,
      }}
    >
      <span
        className="h-7 w-1.5 shrink-0 rounded-full"
        style={{ backgroundColor: NOTE_ACCENT }}
        aria-hidden
      />
      <p className="text-[12px] leading-snug text-black">
        {UMRAH_HOTEL_NOTES.extraBeds} {UMRAH_HOTEL_NOTES.checkTimes}
      </p>
    </div>
  );
}
