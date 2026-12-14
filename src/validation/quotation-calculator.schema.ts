import { z } from "zod";

import { QUOTATION_CUSTOMER_SOURCE_VALUES } from "@/features/quotations/lib/quotation-customer-source";

const moneyField = z.coerce.number().min(0, "Must be zero or greater");

export const quotationCalculatorSaveSchema = z.object({
  customerName: z.string().trim().min(1, "Customer name is required"),
  customerNumber: z.string().trim().optional(),
  customerEmail: z
    .string()
    .trim()
    .optional()
    .refine(
      (value) => !value || z.string().email().safeParse(value).success,
      "Enter a valid customer email address",
    ),
  customerSource: z
    .union([z.enum(QUOTATION_CUSTOMER_SOURCE_VALUES), z.literal("")])
    .optional(),
  options: z
    .array(
      z.object({
        numPax: z.coerce.number().int().min(1, "At least 1 passenger"),
        flightAdult: moneyField,
        flightYouth: moneyField,
        flightChild: moneyField,
        flightInfant: moneyField,
        flightAdultQuantity: z.coerce.number().int().min(0).optional(),
        flightYouthQuantity: z.coerce.number().int().min(0).optional(),
        flightChildQuantity: z.coerce.number().int().min(0).optional(),
        flightInfantQuantity: z.coerce.number().int().min(0).optional(),
        markupPerPerson: moneyField,
        transferCost: moneyField,
        rawItinerary: z.string().max(10000).optional(),
      }),
    )
    .min(1, "At least one option is required"),
});

export type TQuotationCalculatorSaveInput = z.infer<
  typeof quotationCalculatorSaveSchema
>;
