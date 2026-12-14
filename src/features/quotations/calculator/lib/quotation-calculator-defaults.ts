import { createEmptyCalculatorStates } from "@/features/quotations/calculator/lib/quotation-calculator-type-state";
import { normalizeCustomIncludedServices } from "@/features/quotations/calculator/lib/quotation-custom-included-services";
import {
  createEmptyFlightFamily,
  resolveFlightFamilies,
  syncOptionFromFlightFamilies,
} from "@/features/quotations/calculator/lib/quotation-flight-families";
import { DEFAULT_HOTEL_STAY_COUNT } from "@/features/quotations/calculator/lib/quotation-hotel-slots";
import { getDefaultIncludedServices } from "@/features/quotations/calculator/lib/quotation-transfer.constants";
import { getDefaultZiyarahPricingMode } from "@/features/quotations/calculator/lib/quotation-ziyarah-pricing";
import type {
  TQuotationCalculatorType,
  TQuotationDraft,
  TQuotationHotel,
  TQuotationOption,
  TQuotationRoute,
} from "@/types/quotation.type";

export const HOTEL_BOARD_OPTIONS = [
  "All-Inclusive",
  "Half-Board",
  "Full-Board",
  "Bed & Breakfast",
  "Room Only",
] as const;

export function createEmptyHotel(
  location = "",
  areaSlug?: string,
): TQuotationHotel {
  return {
    name: "",
    city: "",
    country: "",
    location,
    areaSlug,
    distance: "",
    checkIn: "",
    checkOut: "",
    roomType: "",
    board: "",
    cost: 0,
  };
}

export function createDefaultHotels(
  count = DEFAULT_HOTEL_STAY_COUNT,
): TQuotationHotel[] {
  return Array.from({ length: count }, () => createEmptyHotel());
}

export const QUOTATION_DRAFT_STORAGE_KEY = "quotation-calculator-draft";

function createRoute(): TQuotationRoute {
  return { id: crypto.randomUUID(), from: "", to: "" };
}

export function createInitialOption(
  title = "Option 1",
  calculatorType: TQuotationCalculatorType = "umrah",
): TQuotationOption {
  const flightFamily = createEmptyFlightFamily();

  return {
    id: crypto.randomUUID(),
    title,
    ...syncOptionFromFlightFamilies([flightFamily]),
    hotels: createDefaultHotels(),
    visaUmrah: { pax: 0, cost: 0 },
    visaEVW: { pax: 0, cost: 0 },
    visaHoliday: { pax: 0, cost: 0 },
    visaSaudiTourist: { pax: 0, cost: 0 },
    transferCost: 0,
    ziyarahCost: 0,
    ziyarahPricingMode: getDefaultZiyarahPricingMode(calculatorType),
    includedServices: getDefaultIncludedServices(calculatorType),
    customIncludedServices: [],
    vehicleName: "",
    vehicleQuantity: 1,
    routes: [createRoute()],
    officeNote: "",
    customerNote: "",
    numPax: 1,
    markupPerPerson: 0,
    flightSectionEnabled: true,
    hotelSectionEnabled: true,
    visaSectionEnabled: true,
    transferSectionEnabled: true,
    officeNoteSectionEnabled: true,
    customerNoteSectionEnabled: true,
  };
}

export function createEmptyDraft(): TQuotationDraft {
  return {
    customerName: "",
    customerNumber: "",
    customerEmail: "",
    customerSource: "",
    calculatorType: "umrah",
    quotationDate: new Date().toISOString(),
    status: "draft",
    currency: "GBP",
    templateId: "classic",
    calculatorStates: createEmptyCalculatorStates(),
  };
}

export function createRouteRow(): TQuotationRoute {
  return createRoute();
}

/** Clears location/hotel identity so the next option can pick different hotels. */
function clearHotelLocationFields(hotel: TQuotationHotel): TQuotationHotel {
  return {
    name: "",
    city: "",
    country: "",
    location: "",
    distance: hotel.distance,
    checkIn: hotel.checkIn,
    checkOut: hotel.checkOut,
    roomType: hotel.roomType,
    board: hotel.board,
    cost: hotel.cost,
  };
}

/**
 * Copies the previous option as-is for Add option.
 * Hotel stay details (dates, board, room, cost, distance) are kept;
 * only location/hotel identity fields are cleared.
 */
export function createOptionFromPrevious(
  source: TQuotationOption,
): TQuotationOption {
  const copy = JSON.parse(JSON.stringify(source)) as TQuotationOption;
  const flightFamilies = resolveFlightFamilies(copy).map((family) => ({
    ...family,
    id: crypto.randomUUID(),
  }));
  const hotels = (copy.hotels?.length ? copy.hotels : createDefaultHotels()).map(
    clearHotelLocationFields,
  );
  const routes = (copy.routes ?? []).map((route) => ({
    ...route,
    id: crypto.randomUUID(),
  }));

  return {
    ...copy,
    id: crypto.randomUUID(),
    title: "",
    hotels,
    routes,
    ...syncOptionFromFlightFamilies(flightFamilies),
    customIncludedServices: normalizeCustomIncludedServices(
      copy.customIncludedServices,
    ),
  };
}
