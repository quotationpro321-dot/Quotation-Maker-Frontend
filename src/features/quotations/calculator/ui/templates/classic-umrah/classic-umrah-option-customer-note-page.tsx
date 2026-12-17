import {
  UMRAH_PDF_PANEL_BG,
  UMRAH_PDF_PANEL_BORDER,
} from "@/features/quotations/calculator/lib/quotation-classic-umrah-copy";
import { hasExportableCustomerNote } from "@/features/quotations/calculator/lib/quotation-customer-note";
import type { TQuotationOption } from "@/types/quotation.type";

import { ClassicUmrahPageShell } from "./classic-umrah-page-shell";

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
        className="mt-2 overflow-hidden rounded-none border"
        style={{ borderColor: UMRAH_PDF_PANEL_BORDER, backgroundColor: UMRAH_PDF_PANEL_BG }}
      >
        <p className="px-5 py-4 text-center text-[13px] leading-snug font-bold whitespace-pre-line text-black">
          {option.customerNote.trim()}
        </p>
      </div>
    </ClassicUmrahPageShell>
  );
}
