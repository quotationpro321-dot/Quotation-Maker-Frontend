"use client";

import type { Dispatch, SetStateAction } from "react";
import { useCallback } from "react";

import {
  applyAirlineToSegments,
  applyAirportToSegments,
  withoutMissingAirline,
  withoutMissingAirport,
} from "@/features/flight-converter/lib/apply-reference-data";
import type {
  NormalizedSegment,
  ParseItineraryResponse,
} from "@/features/flight-converter/types/flight-converter.types";
import type {
  IAirlineReference,
  IAirportReference,
} from "@/features/flight-converter/types/flight-reference.types";

type TUseReferenceResolutionParams = {
  setParseResult: Dispatch<SetStateAction<ParseItineraryResponse | null>>;
  setEditableSegments: Dispatch<SetStateAction<NormalizedSegment[]>>;
};

/**
 * Patches the current preview in place once a missing airline/airport is saved,
 * so manual segment edits are kept and no re-parse is needed.
 */
export function useReferenceResolution({
  setParseResult,
  setEditableSegments,
}: TUseReferenceResolutionParams) {
  const handleAirlineCreated = useCallback(
    (airline: IAirlineReference) => {
      setEditableSegments((segments) =>
        applyAirlineToSegments(segments, airline),
      );
      setParseResult((result) =>
        result ? withoutMissingAirline(result, airline.iata) : result,
      );
    },
    [setEditableSegments, setParseResult],
  );

  const handleAirportCreated = useCallback(
    (airport: IAirportReference) => {
      setEditableSegments((segments) =>
        applyAirportToSegments(segments, airport),
      );
      setParseResult((result) =>
        result ? withoutMissingAirport(result, airport.iata) : result,
      );
    },
    [setEditableSegments, setParseResult],
  );

  return { handleAirlineCreated, handleAirportCreated };
}
