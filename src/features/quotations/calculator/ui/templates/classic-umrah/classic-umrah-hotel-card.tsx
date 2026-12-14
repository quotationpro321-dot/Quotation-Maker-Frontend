import { format } from "date-fns";
import { BedDouble, Clock3, Moon, Utensils } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import {
  UMRAH_PDF_PILL_BORDER,
  UMRAH_PDF_TABLE_CELL,
  UMRAH_PDF_TEAL,
} from "@/features/quotations/calculator/lib/quotation-classic-umrah-copy";
import {
  computeStayNights,
  parseHotelStayDate,
} from "@/features/quotations/calculator/lib/quotation-holiday-summary";
import { getHotelStayLabel } from "@/features/quotations/calculator/lib/quotation-hotel-slots";
import type { TQuotationHotel } from "@/types/quotation.type";

function ordinalDay(day: number): string {
  const mod100 = day % 100;
  if (mod100 >= 11 && mod100 <= 13) return `${day}th`;
  switch (day % 10) {
    case 1:
      return `${day}st`;
    case 2:
      return `${day}nd`;
    case 3:
      return `${day}rd`;
    default:
      return `${day}th`;
  }
}

function formatHotelDatePill(value: string): string {
  const date = parseHotelStayDate(value);
  if (!date) return value || "—";
  return `${ordinalDay(date.getDate())} ${format(date, "MMM")}`;
}

function titleCaseLabel(label: string): string {
  return label
    .toLowerCase()
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

function DetailLine({
  icon: Icon,
  label,
  children,
}: {
  icon: LucideIcon;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-w-0 items-center gap-1.5 text-[11px] text-black">
      <Icon
        className="size-3.5 shrink-0"
        strokeWidth={2.25}
        style={{ color: UMRAH_PDF_PILL_BORDER }}
      />
      <span className="font-semibold whitespace-nowrap">{label}:</span>
      <span className="min-w-0 font-bold">{children}</span>
    </div>
  );
}

function GoldDatePill({ value }: { value: string }) {
  return (
    <span
      className="inline-flex rounded-[3px] px-1.5 py-0.5 text-[10.5px] font-bold text-white"
      style={{ backgroundColor: UMRAH_PDF_PILL_BORDER }}
    >
      {formatHotelDatePill(value)}
    </span>
  );
}

export function ClassicUmrahHotelCard({
  hotel,
  index,
}: {
  hotel: TQuotationHotel;
  index: number;
}) {
  const nights = computeStayNights(hotel.checkIn, hotel.checkOut);

  return (
    <div
      className="relative overflow-hidden rounded-lg border"
      style={{
        borderColor: "#c9b47a",
        backgroundColor: UMRAH_PDF_TABLE_CELL,
      }}
    >
      <div
        className="absolute top-0 left-0 rounded-br-md px-3 py-1 text-[11px] font-bold text-white"
        style={{ backgroundColor: UMRAH_PDF_TEAL }}
      >
        {titleCaseLabel(getHotelStayLabel(hotel, index))}
      </div>

      <div className="space-y-2 px-3 pt-8 pb-3">
        <div>
          <p className="text-[13px] font-bold leading-snug text-black">
            {hotel.name || "Hotel to be confirmed"}
            <span className="font-semibold"> or Similar</span>
          </p>
          {hotel.distance ? (
            <p className="pt-0.5 text-[11px] text-black">{hotel.distance}</p>
          ) : null}
        </div>

        <div
          className="border-t border-dashed pt-2"
          style={{ borderColor: UMRAH_PDF_PILL_BORDER }}
        >
          <div className="grid grid-cols-2 gap-x-3 gap-y-2">
            <DetailLine icon={Clock3} label="Check In">
              <GoldDatePill value={hotel.checkIn} />
            </DetailLine>
            <DetailLine icon={Clock3} label="Check Out">
              <GoldDatePill value={hotel.checkOut} />
            </DetailLine>
            <DetailLine icon={Moon} label="Nights">
              {nights ?? "—"}
            </DetailLine>
            <DetailLine icon={BedDouble} label="Room">
              {hotel.roomType || "—"}
            </DetailLine>
            <DetailLine icon={Utensils} label="Board">
              {hotel.board || "—"}
            </DetailLine>
          </div>
        </div>
      </div>
    </div>
  );
}
