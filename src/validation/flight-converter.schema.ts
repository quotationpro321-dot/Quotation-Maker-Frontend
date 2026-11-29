import { z } from "zod";

export const flightConverterInputSchema = z.object({
  rawText: z
    .string()
    .trim()
    .min(10, "Paste at least one valid flight segment line.")
    .max(50_000, "Itinerary text is too long."),
});

export const airlineReferenceFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Airline name is required.")
    .max(120, "Airline name is too long."),
  country: z.string().trim().max(80, "Country is too long."),
});

export const airportReferenceFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Airport name is required.")
    .max(160, "Airport name is too long."),
  city: z.string().trim().max(80, "City is too long."),
  country: z.string().trim().max(80, "Country is too long."),
});

export type TFlightConverterInput = z.infer<typeof flightConverterInputSchema>;
