"use client";

import { DatabaseZap, Plus } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { normalizeMissingReferences } from "@/features/flight-converter/lib/apply-reference-data";
import type {
  IAirlineReference,
  IAirportReference,
  IMissingReferences,
} from "@/features/flight-converter/types/flight-reference.types";
import { AddAirlineDialog } from "@/features/flight-converter/ui/add-airline-dialog";
import { AddAirportDialog } from "@/features/flight-converter/ui/add-airport-dialog";

type TMissingReferencesPanelProps = {
  missingReferences: IMissingReferences | null | undefined;
  onAirlineCreated: (airline: IAirlineReference) => void;
  onAirportCreated: (airport: IAirportReference) => void;
};

type TMissingCodeRowProps = {
  label: string;
  codes: string[];
  actionLabel: string;
  onAdd: (code: string) => void;
};

function MissingCodeRow({ label, codes, actionLabel, onAdd }: TMissingCodeRowProps) {
  if (codes.length === 0) return null;

  return (
    <div className="space-y-2">
      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        {label}
      </p>
      <ul className="flex flex-wrap gap-2">
        {codes.map((code) => (
          <li
            key={code}
            className="flex items-center gap-2 rounded! border border-border bg-card py-1 pr-1 pl-3"
          >
            <span className="font-mono text-sm font-semibold">{code}</span>
            <Button
              type="button"
              size="sm"
              variant="outline"
              className="h-7 rounded!"
              onClick={() => onAdd(code)}
            >
              <Plus className="size-3.5" />
              {actionLabel}
            </Button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function MissingReferencesPanel({
  missingReferences,
  onAirlineCreated,
  onAirportCreated,
}: TMissingReferencesPanelProps) {
  const [airlineCode, setAirlineCode] = useState<string | null>(null);
  const [airportCode, setAirportCode] = useState<string | null>(null);
  const { airlineCodes, airportCodes } =
    normalizeMissingReferences(missingReferences);

  if (airlineCodes.length === 0 && airportCodes.length === 0) return null;

  return (
    <section
      aria-label="Missing airline and airport data"
      className="space-y-4 rounded! border border-amber-500/30 bg-amber-500/5 p-4"
    >
      <div className="flex gap-3">
        <DatabaseZap className="mt-0.5 size-4 shrink-0 text-amber-700 dark:text-amber-300" />
        <div className="space-y-1">
          <h2 className="text-sm font-semibold text-amber-900 dark:text-amber-200">
            Not found in the database
          </h2>
          <p className="text-sm text-amber-900/80 dark:text-amber-200/80">
            Add these once and the itinerary shows the correct names
            {airlineCodes.length > 0 ? " and logos" : ""} now and in future
            conversions.
          </p>
        </div>
      </div>

      <MissingCodeRow
        label="Airlines"
        codes={airlineCodes}
        actionLabel="Add airline"
        onAdd={setAirlineCode}
      />
      <MissingCodeRow
        label="Airports"
        codes={airportCodes}
        actionLabel="Add airport"
        onAdd={setAirportCode}
      />

      {airlineCode && (
        <AddAirlineDialog
          key={airlineCode}
          iata={airlineCode}
          onOpenChange={(open) => !open && setAirlineCode(null)}
          onCreated={onAirlineCreated}
        />
      )}
      {airportCode && (
        <AddAirportDialog
          key={airportCode}
          iata={airportCode}
          onOpenChange={(open) => !open && setAirportCode(null)}
          onCreated={onAirportCreated}
        />
      )}
    </section>
  );
}
