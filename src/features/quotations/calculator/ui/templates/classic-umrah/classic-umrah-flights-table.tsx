import type { NormalizedSegment } from "@/features/flight-converter/types/flight-converter.types";
import { AirlineLogo } from "@/features/flight-converter/ui/airline-logo";
import {
  UMRAH_PDF_TABLE_BORDER,
  UMRAH_PDF_TABLE_CELL,
  UMRAH_PDF_TEAL,
} from "@/features/quotations/calculator/lib/quotation-classic-umrah-copy";

/** Fixed column widths (px) tuned to fill the A4 flights page exactly. */
const COLUMN_WIDTHS = {
  logo: 58,
  date: 54,
  airline: 62,
  flightNo: 48,
  operatedBy: 62,
  depart: 46,
  from: 118,
  arrive: 50,
  at: 118,
  duration: 58,
  transit: 58,
} as const;

const TABLE_WIDTH = Object.values(COLUMN_WIDTHS).reduce((sum, w) => sum + w, 0);

const HEADERS: Array<{ key: keyof typeof COLUMN_WIDTHS; label: string }> = [
  { key: "logo", label: "" },
  { key: "date", label: "Date" },
  { key: "airline", label: "Airline" },
  { key: "flightNo", label: "Flight No" },
  { key: "operatedBy", label: "Operated By" },
  { key: "depart", label: "Depart" },
  { key: "from", label: "From" },
  { key: "arrive", label: "Arrive" },
  { key: "at", label: "At" },
  { key: "duration", label: "Duration" },
  { key: "transit", label: "Transit" },
];

function splitArrivalDisplay(display: string): {
  time: string;
  note: string | null;
} {
  const idx = display.indexOf(" (");
  if (idx === -1) return { time: display, note: null };
  return { time: display.slice(0, idx), note: display.slice(idx + 2, -1) };
}

const cellBase =
  "align-middle px-1.5 py-2.5 text-center text-[9.5px] font-semibold leading-tight break-words overflow-hidden";
const gridLine = `1.5px solid ${UMRAH_PDF_TABLE_BORDER}`;

export function ClassicUmrahFlightsTable({
  segments,
  headerColor = UMRAH_PDF_TEAL,
}: {
  segments: NormalizedSegment[];
  headerColor?: string;
}) {
  const lastColIndex = HEADERS.length - 1;

  return (
    <div
      className="overflow-hidden rounded-[10px]"
      style={{
        width: TABLE_WIDTH,
        border: gridLine,
        backgroundColor: UMRAH_PDF_TABLE_BORDER,
      }}
    >
      <table
        className="border-separate"
        style={{
          width: "100%",
          tableLayout: "fixed",
          borderSpacing: 0,
          borderCollapse: "separate",
        }}
      >
        <colgroup>
          {HEADERS.map((header) => (
            <col key={header.key} style={{ width: COLUMN_WIDTHS[header.key] }} />
          ))}
        </colgroup>

        <thead>
          <tr>
            {HEADERS.map((header, colIndex) => (
              <th
                key={header.key}
                className="px-1.5 py-2.5 text-center text-[9.5px] font-bold leading-tight text-white"
                style={{
                  backgroundColor: headerColor,
                  borderRight:
                    colIndex < lastColIndex ? gridLine : "none",
                  borderBottom: gridLine,
                }}
              >
                {header.label}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {segments.map((seg, rowIndex) => {
            const arrival = splitArrivalDisplay(seg.arrivalDisplay);
            const isLastRow = rowIndex === segments.length - 1;
            const cellStyle = (colIndex: number) => ({
              backgroundColor: UMRAH_PDF_TABLE_CELL,
              color: "#000000",
              borderRight: colIndex < lastColIndex ? gridLine : "none",
              borderBottom: isLastRow ? "none" : gridLine,
            });

            return (
              <tr key={`${seg.segmentOrder}-${rowIndex}`}>
                <td className={cellBase} style={cellStyle(0)}>
                  <div className="mx-auto flex h-6 max-w-full items-center justify-center">
                    <AirlineLogo segment={seg} maxHeightPx={22} />
                  </div>
                </td>
                <td className={cellBase} style={cellStyle(1)}>
                  {seg.departureDateDisplay}
                </td>
                <td className={cellBase} style={cellStyle(2)}>
                  {seg.airlineName}
                </td>
                <td className={cellBase} style={cellStyle(3)}>
                  {seg.flightNumber}
                </td>
                <td className={cellBase} style={cellStyle(4)}>
                  {seg.airlineName}
                </td>
                <td className={cellBase} style={cellStyle(5)}>
                  {seg.departureTime}
                </td>
                <td className={cellBase} style={cellStyle(6)}>
                  {seg.fromName} ({seg.fromCode})
                </td>
                <td className={cellBase} style={cellStyle(7)}>
                  {arrival.time}
                  {arrival.note ? (
                    <span className="mt-0.5 block text-[8px] font-medium italic opacity-70">
                      ({arrival.note})
                    </span>
                  ) : null}
                </td>
                <td className={cellBase} style={cellStyle(8)}>
                  {seg.toName} ({seg.toCode})
                </td>
                <td className={cellBase} style={cellStyle(9)}>
                  {seg.durationDisplay}
                </td>
                <td className={cellBase} style={cellStyle(10)}>
                  {seg.transitDisplay || "—"}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
