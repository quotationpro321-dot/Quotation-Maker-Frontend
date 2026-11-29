"use client";

import { ImagePlus, X } from "lucide-react";
import type { ChangeEvent, RefObject } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AIRLINE_LOGO_ACCEPT } from "@/features/flight-converter/lib/validate-airline-logo-file";

type TAirlineLogoPickerProps = {
  inputId: string;
  inputRef: RefObject<HTMLInputElement | null>;
  previewUrl: string | null;
  error?: string;
  disabled?: boolean;
  onPickClick: () => void;
  onFileChange: (event: ChangeEvent<HTMLInputElement>) => void;
  onRemove: () => void;
};

export function AirlineLogoPicker({
  inputId,
  inputRef,
  previewUrl,
  error,
  disabled,
  onPickClick,
  onFileChange,
  onRemove,
}: TAirlineLogoPickerProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor={inputId}>
        Logo <span className="font-normal text-muted-foreground">(optional)</span>
      </Label>
      <Input
        id={inputId}
        ref={inputRef}
        type="file"
        accept={AIRLINE_LOGO_ACCEPT}
        tabIndex={-1}
        className="sr-only"
        onChange={onFileChange}
      />
      <div className="flex items-center gap-4">
        <div className="flex h-16 w-28 shrink-0 items-center justify-center overflow-hidden rounded! border border-dashed border-border bg-muted/40">
          {previewUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={previewUrl}
              alt="Selected airline logo"
              className="max-h-full max-w-full object-contain"
            />
          ) : (
            <ImagePlus className="size-6 text-muted-foreground" aria-hidden />
          )}
        </div>
        <div className="flex flex-col items-start gap-1.5">
          <div className="flex gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="rounded!"
              disabled={disabled}
              onClick={onPickClick}
            >
              {previewUrl ? "Change logo" : "Choose logo"}
            </Button>
            {previewUrl && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="rounded!"
                disabled={disabled}
                onClick={onRemove}
              >
                <X className="size-4" />
                Remove
              </Button>
            )}
          </div>
          <p className="text-xs text-muted-foreground">
            JPG, PNG or WEBP, 2MB max. Without a logo the airline name is shown.
          </p>
        </div>
      </div>
      {error && (
        <p className="text-xs font-medium text-destructive" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
