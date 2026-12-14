import type { TFilledHotelStay } from "@/features/quotations/calculator/lib/quotation-hotel-slots";
import {
  isHotelSectionExported,
  isTransferSectionExported,
} from "@/features/quotations/calculator/lib/quotation-section-export";
import type { TQuotationOption } from "@/types/quotation.type";

import { ClassicUmrahHotelCard } from "./classic-umrah-hotel-card";
import { ClassicUmrahHotelNotes } from "./classic-umrah-hotel-notes";
import { ClassicUmrahOptionPricing } from "./classic-umrah-option-pricing";
import { ClassicUmrahOptionServices } from "./classic-umrah-option-services";
import { ClassicUmrahPageShell } from "./classic-umrah-page-shell";

type TClassicUmrahOptionTransfersPageProps = {
  option: TQuotationOption;
  optionNumber: number;
  currency: string;
  /** Hotels shown on this combined Option page (usually the last chunk). */
  hotels?: TFilledHotelStay[];
};

/**
 * Option page matching the agency voucher: hotels → transfer/route → visa → pricing.
 */
export function ClassicUmrahOptionTransfersPage({
  option,
  optionNumber,
  currency,
  hotels = [],
}: TClassicUmrahOptionTransfersPageProps) {
  const showHotels = isHotelSectionExported(option) && hotels.length > 0;
  const showTransfers = isTransferSectionExported(option);

  return (
    <ClassicUmrahPageShell title={`Option-${optionNumber}`}>
      {showHotels ? (
        <>
          <div
            className={`grid gap-3 pt-1 ${hotels.length > 1 ? "grid-cols-2" : "grid-cols-1"}`}
          >
            {hotels.map(({ hotel, index }) => (
              <ClassicUmrahHotelCard
                key={`option-${optionNumber}-hotel-${index}`}
                hotel={hotel}
                index={index}
              />
            ))}
          </div>
          <ClassicUmrahHotelNotes />
        </>
      ) : null}

      <ClassicUmrahOptionServices option={option} />

      <ClassicUmrahOptionPricing
        option={option}
        currency={currency}
        showTransferInstruction={showTransfers}
      />
    </ClassicUmrahPageShell>
  );
}
