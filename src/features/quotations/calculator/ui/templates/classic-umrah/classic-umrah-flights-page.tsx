import { Briefcase, Luggage } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import {
  UMRAH_INVITE_LINE,
  UMRAH_PDF_PILL_BORDER,
  UMRAH_PDF_TABLE_CELL,
  UMRAH_PDF_TEAL,
} from "@/features/quotations/calculator/lib/quotation-classic-umrah-copy";
import { QUOTATION_A4_WIDTH_PX } from "@/features/quotations/calculator/lib/quotation-classic-umrah.constants";
import {
  getFlightItineraryImage,
  getFlightItineraryMode,
  hasFlightItineraryContent,
} from "@/features/quotations/calculator/lib/quotation-flight-itinerary";
import { isFlightSectionExported } from "@/features/quotations/calculator/lib/quotation-section-export";
import { QuotationFlightItineraryImagePreview } from "@/features/quotations/calculator/ui/quotation-flight-itinerary-image-preview";
import type { TQuotationOption } from "@/types/quotation.type";

import { ClassicUmrahFlightsTable } from "./classic-umrah-flights-table";
import {
  CLASSIC_UMRAH_PAGE_MARGIN_PX,
  ClassicUmrahPageShell,
} from "./classic-umrah-page-shell";
import { ClassicUmrahSectionPill } from "./classic-umrah-primitives";

const FLIGHTS_TABLE_GUTTER_PX = 18;
const FLIGHTS_TABLE_BLEED_PX =
  CLASSIC_UMRAH_PAGE_MARGIN_PX - FLIGHTS_TABLE_GUTTER_PX;
const FLIGHTS_CONTENT_WIDTH_PX =
  QUOTATION_A4_WIDTH_PX - CLASSIC_UMRAH_PAGE_MARGIN_PX * 2;

const BAGGAGE_GOLD = UMRAH_PDF_PILL_BORDER; // #d69400
const BAGGAGE_KG_TEXT = "#c2bc8a";
const BAGGAGE_LEFT_BG = UMRAH_PDF_TABLE_CELL; // #f2ebd9
const BAGGAGE_RIGHT_BG = UMRAH_PDF_TEAL; // #24595f
/** Centered row width matching the reference voucher (~half of content). */
const BAGGAGE_ROW_WIDTH_PX = 460;

/** Split "23 KG Per Person" into gold weight + white remainder. */
function splitBaggageValue(value: string): {
  accent: string | null;
  rest: string;
} {
  const match = value.match(/^(.+?\bKG)\s*(.*)$/i);
  if (!match) return { accent: null, rest: value };
  return { accent: match[1] ?? null, rest: match[2] || "" };
}

function BaggageRow({
  label,
  value,
  icon: Icon,
}: {
  label: string;
  value: string;
  icon: LucideIcon;
}) {
  const { accent, rest } = splitBaggageValue(value);

  return (
    <div
      className="mx-auto flex overflow-hidden rounded-[10px] border-[1.5px]"
      style={{
        borderColor: BAGGAGE_GOLD,
        width: BAGGAGE_ROW_WIDTH_PX,
        maxWidth: "100%",
      }}
    >
      <div
        className="flex w-[45%] shrink-0 items-center gap-2.5 border-r-[1.5px] px-4 py-3 text-[14px] font-bold text-black"
        style={{
          backgroundColor: BAGGAGE_LEFT_BG,
          borderColor: BAGGAGE_GOLD,
        }}
      >
        <Icon
          className="size-[18px] shrink-0"
          strokeWidth={2.25}
          style={{ color: BAGGAGE_GOLD }}
        />
        {label}
      </div>
      <div
        className="flex flex-1 items-center gap-1.5 px-4 py-3 text-[15px] font-bold text-white"
        style={{ backgroundColor: BAGGAGE_RIGHT_BG }}
      >
        {accent ? (
          <span style={{ color: BAGGAGE_KG_TEXT }}>{accent}</span>
        ) : null}
        {rest ? <span className="text-white">{rest}</span> : null}
      </div>
    </div>
  );
}

export function ClassicUmrahFlightsPage({ option }: { option: TQuotationOption }) {
  if (!isFlightSectionExported(option)) return null;

  const segments = option.flightSegments ?? [];
  const isImageMode = getFlightItineraryMode(option) === "image";
  const itineraryImage = getFlightItineraryImage(option);
  const hasItinerary = hasFlightItineraryContent(option);

  return (
    <ClassicUmrahPageShell title="Flights Itinerary">
      <p className="px-4 pt-2 text-center text-[13px] italic leading-snug text-slate-800">
        {UMRAH_INVITE_LINE}
      </p>

      <div className="pt-5 pb-3">
        {hasItinerary ? (
          isImageMode && itineraryImage ? (
            <div className="flex justify-center pb-2">
              <QuotationFlightItineraryImagePreview
                src={itineraryImage}
                maxWidthPx={FLIGHTS_CONTENT_WIDTH_PX}
              />
            </div>
          ) : (
            <div
              className="flex justify-center"
              style={{
                marginLeft: -FLIGHTS_TABLE_BLEED_PX,
                marginRight: -FLIGHTS_TABLE_BLEED_PX,
              }}
            >
              <ClassicUmrahFlightsTable segments={segments} />
            </div>
          )
        ) : (
          <div className="rounded-lg border border-dashed border-slate-300 px-5 py-10 text-center text-[13px] text-slate-500">
            Flight itinerary will appear here once added in the calculator.
          </div>
        )}
      </div>

      <ClassicUmrahSectionPill className="pt-8 pb-3">
        Baggage Information:
      </ClassicUmrahSectionPill>

      <div className="space-y-3 pb-6">
        <BaggageRow
          label="Hold Luggage"
          value={option.holdLuggage || "0 KG Per Person"}
          icon={Luggage}
        />
        <BaggageRow
          label="Cabin Luggage"
          value={option.cabinLuggage || "Small Baggage Per Person"}
          icon={Briefcase}
        />
      </div>
    </ClassicUmrahPageShell>
  );
}
