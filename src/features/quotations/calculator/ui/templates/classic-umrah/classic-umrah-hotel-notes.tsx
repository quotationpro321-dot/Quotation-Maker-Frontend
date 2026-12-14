import { UMRAH_HOTEL_NOTES } from "@/features/quotations/calculator/lib/quotation-classic-umrah-copy";

const NOTE_BG = "#fdf7e9";
const NOTE_BORDER = "#e6c991";
const NOTE_ACCENT = "#f5a623";

/** Cream callout under hotel cards — orange accent bar on the left. */
export function ClassicUmrahHotelNotes() {
  return (
    <div
      className="relative my-3 overflow-hidden rounded-2xl border px-4 py-2.5 pl-6"
      style={{
        backgroundColor: NOTE_BG,
        borderColor: NOTE_BORDER,
      }}
    >
      <span
        className="absolute top-2 bottom-2 left-2 w-[5px] rounded-full"
        style={{ backgroundColor: NOTE_ACCENT }}
        aria-hidden
      />
      <p className="text-[10.5px] leading-snug text-[#333333]">
        {UMRAH_HOTEL_NOTES.extraBeds} {UMRAH_HOTEL_NOTES.checkTimes}
      </p>
    </div>
  );
}
