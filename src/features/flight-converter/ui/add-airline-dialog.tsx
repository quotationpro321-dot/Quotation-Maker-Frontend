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
import { useAirlineLogoPicker } from "@/features/flight-converter/hooks/use-airline-logo-picker";
import type { IAirlineReference } from "@/features/flight-converter/types/flight-reference.types";
import { AirlineLogoPicker } from "@/features/flight-converter/ui/airline-logo-picker";
import { useCreateAirlineMutation } from "@/redux/api/flight-converter.api";
import { airlineReferenceFormSchema } from "@/validation/flight-converter.schema";

type TAddAirlineDialogProps = {
  iata: string;
  onOpenChange: (open: boolean) => void;
  onCreated: (airline: IAirlineReference) => void;
};

export function AddAirlineDialog({
  iata,
  onOpenChange,
  onCreated,
}: TAddAirlineDialogProps) {
  const [name, setName] = useState("");
  const [country, setCountry] = useState("");
  const logoPicker = useAirlineLogoPicker();
  const [createAirline, { isLoading }] = useCreateAirlineMutation();

  const handleSave = async () => {
    const parsed = airlineReferenceFormSchema.safeParse({ name, country });
    if (!parsed.success) {
      toast.error(parsed.error.errors[0]?.message ?? "Invalid airline details.");
      return;
    }

    try {
      const response = await createAirline({
        iata,
        name: parsed.data.name,
        country: parsed.data.country || undefined,
        logo: logoPicker.logo,
      }).unwrap();

      toast.success(`${response.data.name} added to the database.`);
      onCreated(response.data);
      onOpenChange(false);
    } catch (error) {
      toast.error(extractApiErrorMessage(error, "Could not add airline."));
    }
  };

  return (
    <Dialog open onOpenChange={onOpenChange}>
      <DialogContent className="gap-5 rounded! p-6 sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Add airline {iata}</DialogTitle>
          <DialogDescription>
            This airline is not in the database yet. Save it once and it is
            recognised in every future itinerary.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-3">
            <div className="space-y-2">
              <Label htmlFor="airline-code">Code</Label>
              <Input
                id="airline-code"
                value={iata}
                readOnly
                disabled
                className="h-10 rounded! font-mono"
              />
            </div>
            <div className="col-span-2 space-y-2">
              <Label htmlFor="airline-name">Airline name</Label>
              <Input
                id="airline-name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="e.g. Biman Bangladesh Airlines"
                className="h-10 rounded!"
                disabled={isLoading}
                autoFocus
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="airline-country">
              Country{" "}
              <span className="font-normal text-muted-foreground">(optional)</span>
            </Label>
            <Input
              id="airline-country"
              value={country}
              onChange={(event) => setCountry(event.target.value)}
              placeholder="e.g. Bangladesh"
              className="h-10 rounded!"
              disabled={isLoading}
            />
          </div>
          <AirlineLogoPicker
            inputId="airline-logo"
            inputRef={logoPicker.inputRef}
            previewUrl={logoPicker.previewUrl}
            error={logoPicker.error}
            disabled={isLoading}
            onPickClick={logoPicker.openPicker}
            onFileChange={logoPicker.onFileChange}
            onRemove={logoPicker.removeLogo}
          />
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
            {isLoading ? "Uploading…" : "Add airline"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
