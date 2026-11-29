"use client";

import { Loader2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { extractApiErrorMessage } from "@/features/auth/lib/extract-api-error-message";
import type { IAirportReference } from "@/features/flight-converter/types/flight-reference.types";
import { useCreateAirportMutation } from "@/redux/api/flight-converter.api";
import { airportReferenceFormSchema } from "@/validation/flight-converter.schema";

type TAddAirportDialogProps = {
  iata: string;
  onOpenChange: (open: boolean) => void;
  onCreated: (airport: IAirportReference) => void;
};

export function AddAirportDialog({
  iata,
  onOpenChange,
  onCreated,
}: TAddAirportDialogProps) {
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [country, setCountry] = useState("");
  const [createAirport, { isLoading }] = useCreateAirportMutation();

  const handleSave = async () => {
    const parsed = airportReferenceFormSchema.safeParse({ name, city, country });
    if (!parsed.success) {
      toast.error(parsed.error.errors[0]?.message ?? "Invalid airport details.");
      return;
    }

    try {
      const response = await createAirport({
        iata,
        name: parsed.data.name,
        city: parsed.data.city || undefined,
        country: parsed.data.country || undefined,
      }).unwrap();

      toast.success(`${response.data.name} added to the database.`);
      onCreated(response.data);
      onOpenChange(false);
    } catch (error) {
      toast.error(extractApiErrorMessage(error, "Could not add airport."));
    }
  };

  return (
    <Dialog open onOpenChange={onOpenChange}>
      <DialogContent className="gap-5 rounded! p-6 sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Add airport {iata}</DialogTitle>
          <DialogDescription>
            This airport is not in the database yet. Save it once and it is
            recognised in every future itinerary.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-3">
            <div className="space-y-2">
              <Label htmlFor="airport-code">Code</Label>
              <Input
                id="airport-code"
                value={iata}
                readOnly
                disabled
                className="h-10 rounded! font-mono"
              />
            </div>
            <div className="col-span-2 space-y-2">
              <Label htmlFor="airport-name">Airport name</Label>
              <Input
                id="airport-name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="e.g. Osmani International Airport"
                className="h-10 rounded!"
                disabled={isLoading}
                autoFocus
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label htmlFor="airport-city">
                City{" "}
                <span className="font-normal text-muted-foreground">(optional)</span>
              </Label>
              <Input
                id="airport-city"
                value={city}
                onChange={(event) => setCity(event.target.value)}
                placeholder="e.g. Sylhet"
                className="h-10 rounded!"
                disabled={isLoading}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="airport-country">
                Country{" "}
                <span className="font-normal text-muted-foreground">(optional)</span>
              </Label>
              <Input
                id="airport-country"
                value={country}
                onChange={(event) => setCountry(event.target.value)}
                placeholder="e.g. Bangladesh"
                className="h-10 rounded!"
                disabled={isLoading}
                onKeyDown={(event) => {
                  if (event.key === "Enter") void handleSave();
                }}
              />
            </div>
          </div>
        </div>

        <DialogFooter className="-mx-6 -mb-6 mt-1 rounded-b!">
          <Button
            type="button"
            variant="outline"
            className="rounded!"
            disabled={isLoading}
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </Button>
          <Button
            type="button"
            className="rounded!"
            disabled={isLoading}
            onClick={() => void handleSave()}
          >
            {isLoading && <Loader2 className="size-4 animate-spin" />}
            Add airport
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
