import {
  UMRAH_PDF_CREAM,
  UMRAH_PDF_GOLD_BORDER,
  UMRAH_PDF_TEAL,
} from "@/features/quotations/calculator/lib/quotation-classic-umrah-copy";
import { hasExportableCustomerNote } from "@/features/quotations/calculator/lib/quotation-customer-note";
import type { TQuotationOption } from "@/types/quotation.type";

import { ClassicUmrahPageShell } from "./classic-umrah-page-shell";
import { ClassicUmrahSectionPill } from "./classic-umrah-primitives";

type TClassicUmrahCustomerNotePageProps = {
  option: TQuotationOption;
};

/** Single document page for customer notes — rendered once after all options. */
export function ClassicUmrahOptionCustomerNotePage({
  option,
}: TClassicUmrahCustomerNotePageProps) {
  if (!hasExportableCustomerNote(option)) return null;

  return (
    <ClassicUmrahPageShell title="Customer Notes">
      <div
        className="mt-2 overflow-hidden rounded-md border"
        style={{ borderColor: UMRAH_PDF_GOLD_BORDER }}
      >
        <div
          className="px-3 py-1.5 text-center text-[13px] font-bold text-white"
          style={{ backgroundColor: UMRAH_PDF_TEAL }}
        >
          Important information
        </div>
        <div
          className="px-4 py-4 text-[12.5px] leading-relaxed text-slate-900"
          style={{ backgroundColor: UMRAH_PDF_CREAM }}
        >
          <p className="whitespace-pre-line">{option.customerNote.trim()}</p>
        </div>
      </div>
    </ClassicUmrahPageShell>
  );
}
