import { formatQuotationMoney } from "@/features/quotations/calculator/lib/calculate-quotation";
import {
  UMRAH_BANK_DETAILS,
  UMRAH_CANCELLATION_NOTES,
  UMRAH_CANCELLATION_ROWS,
  UMRAH_PDF_CREAM,
  UMRAH_PDF_GOLD_BORDER,
  UMRAH_PDF_RED,
  UMRAH_PDF_TEAL,
} from "@/features/quotations/calculator/lib/quotation-classic-umrah-copy";
import { hasExportableCustomerNote } from "@/features/quotations/calculator/lib/quotation-customer-note";
import type { TQuotationOption } from "@/types/quotation.type";

import { ClassicUmrahContactFooter } from "./classic-umrah-contact-footer";
import { ClassicUmrahPageShell } from "./classic-umrah-page-shell";
import { ClassicUmrahSectionPill } from "./classic-umrah-primitives";

const DEPOSIT_ROWS = ["First Deposit", "Second Deposit", "Final Deposit"] as const;
const PAYMENT_BORDER = "#d69400";
const PAYMENT_BG = "#f7f1e3";

export function ClassicUmrahFinalPage({
  option,
  currency,
  consultantName,
  consultantWhatsapp,
  consultantDesignation,
}: {
  option: TQuotationOption;
  currency: string;
  consultantName: string;
  consultantWhatsapp: string;
  consultantDesignation: string;
}) {
  const zero = formatQuotationMoney(0, currency);
  const showCustomerNote = hasExportableCustomerNote(option);

  return (
    <ClassicUmrahPageShell>
      {showCustomerNote ? (
        <>
          <ClassicUmrahSectionPill className="pt-1 pb-2">
            Customer Notes
          </ClassicUmrahSectionPill>
          <div
            className="mb-4 overflow-hidden rounded-md border"
            style={{ borderColor: UMRAH_PDF_GOLD_BORDER }}
          >
            <div
              className="px-3 py-1.5 text-center text-[13px] font-bold text-white"
              style={{ backgroundColor: UMRAH_PDF_TEAL }}
            >
              Important information
            </div>
            <div
              className="px-4 py-3 text-[12.5px] leading-relaxed text-slate-900"
              style={{ backgroundColor: UMRAH_PDF_CREAM }}
            >
              <p className="whitespace-pre-line">{option.customerNote.trim()}</p>
            </div>
          </div>
        </>
      ) : null}

      <ClassicUmrahSectionPill className="pt-1 pb-3">
        Payment Plan:
      </ClassicUmrahSectionPill>

      <div
        className="overflow-hidden rounded-none border"
        style={{ borderColor: PAYMENT_BORDER, backgroundColor: PAYMENT_BG }}
      >
        {DEPOSIT_ROWS.map((label) => (
          <div
            key={label}
            className="grid grid-cols-[1.15fr_1fr_1.25fr_0.9fr] border-b text-center text-[13px] font-bold text-black"
            style={{ borderColor: PAYMENT_BORDER }}
          >
            <div
              className="border-r px-2 py-2.5"
              style={{ borderColor: PAYMENT_BORDER }}
            >
              {label}
            </div>
            <div
              className="border-r px-2 py-2.5"
              style={{ borderColor: PAYMENT_BORDER }}
            >
              —
            </div>
            <div
              className="border-r px-2 py-2.5"
              style={{ borderColor: PAYMENT_BORDER }}
            >
              {zero} PP x 0
            </div>
            <div className="px-2 py-2.5">{zero}</div>
          </div>
        ))}
        <div className="space-y-0.5 px-3 py-4 text-center text-[13px] leading-snug font-bold text-black">
          <p>{UMRAH_BANK_DETAILS.title}</p>
          <p>{UMRAH_BANK_DETAILS.companyName}</p>
          <p>{UMRAH_BANK_DETAILS.accountNumber}</p>
          <p>{UMRAH_BANK_DETAILS.sortCode}</p>
          <p>{UMRAH_BANK_DETAILS.paymentRef}</p>
        </div>
      </div>

      <ClassicUmrahSectionPill className="pt-8 pb-3">
        Cancellation Information:
      </ClassicUmrahSectionPill>

      <div
        className="overflow-hidden rounded-none border"
        style={{ borderColor: PAYMENT_BORDER, backgroundColor: PAYMENT_BG }}
      >
        {UMRAH_CANCELLATION_ROWS.map((row) => (
          <div
            key={row.label}
            className="grid grid-cols-2 border-b text-center text-[13px] font-bold text-black"
            style={{ borderColor: PAYMENT_BORDER }}
          >
            <div
              className="border-r px-3 py-2.5"
              style={{ borderColor: PAYMENT_BORDER }}
            >
              {row.label}
            </div>
            <div className="px-3 py-2.5">{row.value}</div>
          </div>
        ))}
        <div
          className="space-y-2.5 px-5 py-3 text-center text-[11px] italic leading-snug"
          style={{ color: UMRAH_PDF_RED }}
        >
          {UMRAH_CANCELLATION_NOTES.map((note) => (
            <p key={note.slice(0, 32)}>{note}</p>
          ))}
        </div>
      </div>

      <ClassicUmrahContactFooter
        consultantName={consultantName}
        consultantWhatsapp={consultantWhatsapp}
        consultantDesignation={consultantDesignation}
      />
    </ClassicUmrahPageShell>
  );
}
