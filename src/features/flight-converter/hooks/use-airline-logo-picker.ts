"use client";

import type { ChangeEvent } from "react";
import { useCallback, useEffect, useRef, useState } from "react";

import { validateAirlineLogoFile } from "@/features/flight-converter/lib/validate-airline-logo-file";

export function useAirlineLogoPicker() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [logo, setLogo] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [error, setError] = useState<string>();

  useEffect(
    () => () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    },
    [previewUrl],
  );

  const openPicker = useCallback(() => {
    inputRef.current?.click();
  }, []);

  const onFileChange = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    const validationError = validateAirlineLogoFile(file);
    if (validationError) {
      setError(validationError);
      return;
    }

    setError(undefined);
    setLogo(file);
    setPreviewUrl(URL.createObjectURL(file));
  }, []);

  const removeLogo = useCallback(() => {
    setLogo(null);
    setPreviewUrl(null);
    setError(undefined);
  }, []);

  return { inputRef, logo, previewUrl, error, openPicker, onFileChange, removeLogo };
}
