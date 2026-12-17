import type { TQuotationDraft, TQuotationDetail } from "@/types/quotation.type";

import { createEmptyDraft, createInitialOption } from "./quotation-calculator-defaults";
import { createEmptyCalculatorStates } from "./quotation-calculator-type-state";

const MOCK_DETAILS: Record<string, TQuotationDetail> = {
  "q-1": {
    id: "q-1",
    referenceNumber: 1,
    refId: "ASASUM000001",
    readableId: "Alsama > Alsama > umrah q-1",
    calculatorType: "umrah",
    customerName: "Abdullah Rahman",
    customerPhone: "+44 7700 900101",
    customerEmail: "abdullah.rahman@example.com",
    customerSource: "referral",
    customerNumber: "+44 7700 900101",
    quotationDate: "2025-11-10T10:00:00.000Z",
    makkahHotel: "Hilton Makkah Convention Hotel",
    madinahHotel: "Anwar Al Madinah Movenpick Hotel",
    status: "pending",
    createdBy: { id: "user-emp-1", name: "Ahmed Chowdhury" },
    totalValue: 2495,
    currency: "GBP",
    templateId: "classic",
    options: [
      {
        ...createInitialOption("Option 1"),
        hotels: [
          {
            name: "Hilton Makkah Convention Hotel",
            city: "Makkah",
            country: "Saudi Arabia",
            location: "Makkah",
            areaSlug: "makkah",
            distance: "5-7 Minutes",
            checkIn: "10 Dec 2025",
            checkOut: "15 Dec 2025",
            roomType: "Double",
            board: "Half-Board",
            cost: 850,
          },
          {
            name: "Anwar Al Madinah Movenpick Hotel",
            city: "Madinah",
            country: "Saudi Arabia",
            location: "Madinah",
            areaSlug: "madinah",
            distance: "0-1 Minutes",
            checkIn: "15 Dec 2025",
            checkOut: "20 Dec 2025",
            roomType: "Twin",
            board: "Bed & Breakfast",
            cost: 620,
          },
          ...createInitialOption("Option 1").hotels.slice(2),
        ],
        flightAdult: 725,
        numPax: 2,
        markupPerPerson: 150,
        transferCost: 180,
        vehicleName: "Hyundai H1",
        vehicleQuantity: 2,
        routes: [
          {
            id: "route-mock-1",
            from: "Jeddah Airport",
            to: "Makkah Hotel",
          },
          {
            id: "route-mock-2",
            from: "Makkah Hotel",
            to: "Madinah Hotel",
          },
        ],
      },
    ],
  },
  "q-4": {
    id: "q-4",
    referenceNumber: 4,
    refId: "ASA1UM000004",
    readableId: "Alsama > Agent 1 > umrah q-4",
    calculatorType: "umrah",
    customerName: "Sarah Ahmed",
    customerNumber: "",
    customerEmail: "sarah.ahmed@example.com",
    customerSource: "website",
    quotationDate: "2025-11-07T11:00:00.000Z",
    makkahHotel: "Pullman Zamzam Makkah",
    madinahHotel: "Pullman Zamzam Madinah",
    status: "confirmed",
    createdBy: { id: "user-admin-1", name: "Admin User" },
    totalValue: 5200,
    currency: "GBP",
    templateId: "modern",
    options: [
      {
        ...createInitialOption("Option 1"),
        hotels: [
          {
            name: "Pullman Zamzam",
            city: "Makkah",
            country: "Saudi Arabia",
            location: "Makkah",
            areaSlug: "makkah",
            distance: "1-2 Minutes",
            checkIn: "01 Jan 2026",
            checkOut: "08 Jan 2026",
            roomType: "Deluxe",
            board: "Full-Board",
            cost: 1200,
          },
          {
            name: "Pullman Zamzam Madinah",
            city: "Madinah",
            country: "Saudi Arabia",
            location: "Madinah",
            areaSlug: "madinah",
            distance: "2-3 Minutes",
            checkIn: "08 Jan 2026",
            checkOut: "14 Jan 2026",
            roomType: "Deluxe",
            board: "Full-Board",
            cost: 980,
          },
          ...createInitialOption("Option 1").hotels.slice(2),
        ],
        flightAdult: 1450,
        numPax: 3,
        markupPerPerson: 200,
      },
    ],
  },
};

export function loadMockQuotationDetail(id: string): TQuotationDraft | null {
  const detail = MOCK_DETAILS[id];
  if (!detail) return null;

  const calculatorType = detail.calculatorType ?? "umrah";
  const calculatorStates = createEmptyCalculatorStates();
  calculatorStates[calculatorType] = {
    options: detail.options,
    activeOptionIndex: 0,
  };

  return {
    id: detail.id,
    referenceNumber: detail.referenceNumber,
    refId: detail.refId,
    readableId: detail.readableId,
    customerName: detail.customerName,
    customerNumber: detail.customerNumber ?? detail.customerPhone ?? "",
    customerEmail: detail.customerEmail ?? "",
    customerSource: detail.customerSource ?? "",
    calculatorType,
    quotationDate: detail.quotationDate,
    status: detail.status,
    currency: detail.currency,
    templateId: detail.templateId,
    calculatorStates,
  };
}

export type TQuotationDraftRecord = {
  draft: TQuotationDraft;
  /** True when the user changed the form after the last database save. */
  dirty: boolean;
  updatedAt: number;
};

type TSaveDraftOptions = {
  dirty?: boolean;
};

function isQuotationDraft(value: unknown): value is TQuotationDraft {
  if (!value || typeof value !== "object") return false;
  return (
    "customerName" in value ||
    "calculatorStates" in value ||
    "calculatorType" in value
  );
}

function isDraftRecord(value: unknown): value is TQuotationDraftRecord {
  if (!value || typeof value !== "object") return false;
  const record = value as Partial<TQuotationDraftRecord>;
  return typeof record.dirty === "boolean" && isQuotationDraft(record.draft);
}

export function saveDraftToStorage(
  key: string,
  draft: TQuotationDraft,
  options?: TSaveDraftOptions,
): void {
  if (typeof window === "undefined") return;

  const record: TQuotationDraftRecord = {
    draft,
    dirty: options?.dirty ?? true,
    updatedAt: Date.now(),
  };

  try {
    window.localStorage.setItem(key, JSON.stringify(record));
  } catch {
    // Keep the in-memory draft when storage is full or unavailable.
  }
}

export function loadDraftRecord(key: string): TQuotationDraftRecord | null {
  if (typeof window === "undefined") return null;
  const raw = window.localStorage.getItem(key);
  if (!raw) return null;

  try {
    const parsed: unknown = JSON.parse(raw);
    if (isDraftRecord(parsed)) return parsed;
    if (isQuotationDraft(parsed)) {
      return { draft: parsed, dirty: true, updatedAt: 0 };
    }
    return null;
  } catch {
    return null;
  }
}

export function loadDraftFromStorage(key: string): TQuotationDraft | null {
  return loadDraftRecord(key)?.draft ?? null;
}

export function getResumeStorageKey(role: "admin" | "employee"): string {
  return `quotation-calculator-resume-${role}`;
}

export function saveCalculatorResume(
  role: "admin" | "employee",
  editId: string | null,
): void {
  if (typeof window === "undefined") return;

  try {
    window.localStorage.setItem(
      getResumeStorageKey(role),
      JSON.stringify({ editId }),
    );
  } catch {
    // Resume is a convenience; the draft record is the source of the form.
  }
}

export function loadCalculatorResume(
  role: "admin" | "employee",
): string | null {
  if (typeof window === "undefined") return null;
  const raw = window.localStorage.getItem(getResumeStorageKey(role));
  if (!raw) return null;

  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || !("editId" in parsed)) {
      return null;
    }
    const editId = (parsed as { editId?: unknown }).editId;
    return typeof editId === "string" && editId.trim() ? editId : null;
  } catch {
    return null;
  }
}

/** Prefer unsaved local edits over the last database copy. */
export function mergeUnsavedDraft(
  serverDraft: TQuotationDraft,
  record: TQuotationDraftRecord | null,
  editId: string,
): { draft: TQuotationDraft; dirty: boolean } {
  const localDraft = record?.draft;
  const canUseLocal = Boolean(
    record?.dirty && localDraft && (!localDraft.id || localDraft.id === editId),
  );

  if (!canUseLocal || !localDraft) {
    return { draft: serverDraft, dirty: false };
  }

  return {
    draft: {
      ...serverDraft,
      ...localDraft,
      id: serverDraft.id ?? editId,
      referenceNumber: serverDraft.referenceNumber,
      refId: serverDraft.refId,
      readableId: serverDraft.readableId,
    },
    dirty: true,
  };
}

export function clearDraftFromStorage(key: string): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(key);
}

export function getStorageKey(role: "admin" | "employee", editId?: string | null) {
  if (editId) return `quotation-draft-${editId}`;
  return `quotation-draft-new-${role}`;
}

export function draftFromEmpty(): TQuotationDraft {
  return createEmptyDraft();
}
