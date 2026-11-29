import type {
  NormalizedSegment,
  ParseItineraryResponse,
  ParseWarning,
} from "@/features/flight-converter/types/flight-converter.types";
import type {
  IAirlineReference,
  IAirportReference,
} from "@/features/flight-converter/types/flight-reference.types";

const REFERENCE_WARNING_CODES: ReadonlySet<string> = new Set([
  "UNKNOWN_AIRLINE",
  "UNKNOWN_AIRPORT",
]);

/** Missing-reference warnings are shown by the dedicated "add to database" panel instead. */
export function excludeReferenceWarnings(
  warnings: ParseWarning[],
): ParseWarning[] {
  return warnings.filter((warning) => !REFERENCE_WARNING_CODES.has(warning.code));
}

export function countMissingReferences(
  result: Pick<ParseItineraryResponse, "missingReferences">,
): number {
  const { airlineCodes, airportCodes } = result.missingReferences;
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
  return {
    ...result,
    missingReferences: {
      ...result.missingReferences,
      airlineCodes: result.missingReferences.airlineCodes.filter(
        (code) => code !== iata,
      ),
    },
  };
}

export function withoutMissingAirport(
  result: ParseItineraryResponse,
  iata: string,
): ParseItineraryResponse {
  return {
    ...result,
    missingReferences: {
      ...result.missingReferences,
      airportCodes: result.missingReferences.airportCodes.filter(
        (code) => code !== iata,
      ),
    },
  };
}
