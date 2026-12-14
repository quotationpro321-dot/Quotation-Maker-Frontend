import {
  chunkFilledHotelStays,
  listFilledHotelStays,
  type TFilledHotelStay,
} from "@/features/quotations/calculator/lib/quotation-hotel-slots";
import { isHotelSectionExported } from "@/features/quotations/calculator/lib/quotation-section-export";
import type { TQuotationOption } from "@/types/quotation.type";

import { ClassicUmrahHotelCard } from "./classic-umrah-hotel-card";
import { ClassicUmrahHotelNotes } from "./classic-umrah-hotel-notes";
import { ClassicUmrahPageShell } from "./classic-umrah-page-shell";

type THotelsOverflowPageProps = {
  optionNumber: number;
  hotels: TFilledHotelStay[];
};

/** Extra hotel-only pages when an option has more than one hotel chunk. */
function HotelsOverflowPage({ optionNumber, hotels }: THotelsOverflowPageProps) {
  return (
    <ClassicUmrahPageShell title={`Option-${optionNumber}`}>
      <div
        className={`grid gap-3 pt-2 ${hotels.length > 1 ? "grid-cols-2" : "grid-cols-1"}`}
      >
        {hotels.map(({ hotel, index }) => (
          <ClassicUmrahHotelCard
            key={`overflow-hotel-${index}`}
            hotel={hotel}
            index={index}
          />
        ))}
      </div>
      <div className="mt-auto pb-6">
        <ClassicUmrahHotelNotes />
      </div>
    </ClassicUmrahPageShell>
  );
}

type TClassicUmrahOptionHotelsPageProps = {
  option: TQuotationOption;
  optionNumber: number;
};

/**
 * Renders overflow hotel pages only (all chunks except the last).
 * The last chunk is rendered on the combined Option page with transfers/pricing.
 */
export function ClassicUmrahOptionHotelsPage({
  option,
  optionNumber,
}: TClassicUmrahOptionHotelsPageProps) {
  if (!isHotelSectionExported(option)) return null;

  const hotelPages = chunkFilledHotelStays(listFilledHotelStays(option));
  const overflowPages = hotelPages.slice(0, -1);
  if (overflowPages.length === 0) return null;

  return (
    <>
      {overflowPages.map((hotels, pageIndex) => (
        <HotelsOverflowPage
          key={`option-${optionNumber}-hotels-overflow-${pageIndex}`}
          optionNumber={optionNumber}
          hotels={hotels}
        />
      ))}
    </>
  );
}

/** Last hotel chunk for the combined Option page (empty when hotels are hidden). */
export function getOptionPageHotels(option: TQuotationOption): TFilledHotelStay[] {
  if (!isHotelSectionExported(option)) return [];
  const pages = chunkFilledHotelStays(listFilledHotelStays(option));
  return pages[pages.length - 1] ?? [];
}
