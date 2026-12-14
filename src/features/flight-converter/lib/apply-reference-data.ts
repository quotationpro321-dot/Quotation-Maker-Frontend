import type {
  NormalizedSegment,
  ParseItineraryResponse,
  ParseWarning,
} from "@/features/flight-converter/types/flight-converter.types";
import type {
  IAirlineReference,
  IAirportReference,
  IMissingReferences,
} from "@/features/flight-converter/types/flight-reference.types";

const REFERENCE_WARNING_CODES: ReadonlySet<string> = new Set([
  "UNKNOWN_AIRLINE",
  "UNKNOWN_AIRPORT",
]);

export const EMPTY_MISSING_REFERENCES: IMissingReferences = {
  airlineCodes: [],
  airportCodes: [],
};

export function normalizeMissingReferences(
  value: IMissingReferences | null | undefined,
): IMissingReferences {
  return {
    airlineCodes: value?.airlineCodes ?? [],
    airportCodes: value?.airportCodes ?? [],
  };
}

/** Ensures parse payloads are safe to render even if the API omits fields. */
export function normalizeParseItineraryResponse(
  data: ParseItineraryResponse,
): ParseItineraryResponse {
  return {
    ...data,
    format: data.format ?? "unknown",
    segments: data.segments ?? [],
    warnings: data.warnings ?? [],
    errors: data.errors ?? [],
    missingReferences: normalizeMissingReferences(data.missingReferences),
    meta: {
      segmentCount: data.meta?.segmentCount ?? data.segments?.length ?? 0,
      parsedLineCount: data.meta?.parsedLineCount ?? 0,
      skippedLineCount: data.meta?.skippedLineCount ?? 0,
    },
  };
}

/** Missing-reference warnings are shown by the dedicated "add to database" panel instead. */
export function excludeReferenceWarnings(
  warnings: ParseWarning[] | null | undefined,
): ParseWarning[] {
  return (warnings ?? []).filter(
    (warning) => !REFERENCE_WARNING_CODES.has(warning.code),
  );
}

export function countMissingReferences(
  result: Pick<ParseItineraryResponse, "missingReferences"> | null | undefined,
): number {
  const { airlineCodes, airportCodes } = normalizeMissingReferences(
    result?.missingReferences,
  );
  return airlineCodes.length + airportCodes.length;
}

export function applyAirlineToSegments(
  segments: NormalizedSegment[],
  airline: IAirlineReference,
): NormalizedSegment[] {
  return segments.map((segment) =>
    segment.airlineCode === airline.iata
      ? {
          ...segment,
          airlineName: airline.name,
          airlineLogoUrl: airline.logoUrl,
        }
      : segment,
  );
}

export function applyAirportToSegments(
  segments: NormalizedSegment[],
  airport: IAirportReference,
): NormalizedSegment[] {
  return segments.map((segment) => ({
    ...segment,
    fromName: segment.fromCode === airport.iata ? airport.name : segment.fromName,
    toName: segment.toCode === airport.iata ? airport.name : segment.toName,
  }));
}

export function withoutMissingAirline(
  result: ParseItineraryResponse,
  iata: string,
): ParseItineraryResponse {
  const missingReferences = normalizeMissingReferences(result.missingReferences);
  return {
    ...result,
    missingReferences: {
      ...missingReferences,
      airlineCodes: missingReferences.airlineCodes.filter((code) => code !== iata),
    },
  };
}

export function withoutMissingAirport(
  result: ParseItineraryResponse,
  iata: string,
): ParseItineraryResponse {
  const missingReferences = normalizeMissingReferences(result.missingReferences);
  return {
    ...result,
    missingReferences: {
      ...missingReferences,
      airportCodes: missingReferences.airportCodes.filter((code) => code !== iata),
    },
  };
}
