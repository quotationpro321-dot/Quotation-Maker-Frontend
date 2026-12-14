import {
  calculateTotalQuoteValue,
  formatQuotationMoney,
  listQuotationPricingRows,
  type TQuotationPricingRow,
} from "@/features/quotations/calculator/lib/calculate-quotation";
import {
  UMRAH_PDF_PILL_GRADIENT,
  UMRAH_PDF_TABLE_CELL,
  UMRAH_TRANSFER_INSTRUCTION,
} from "@/features/quotations/calculator/lib/quotation-classic-umrah-copy";
import type { TQuotationOption } from "@/types/quotation.type";

const AGE_COLUMNS = ["Adult", "Youth", "Child", "Infant"] as const;
const TOTAL_ROW_BG = "#e8d5b0";

function buildPricingMatrix(rows: TQuotationPricingRow[]) {
  const categories = AGE_COLUMNS.map((label) => {
    const withZiyarah = rows.find(
      (row) =>
        row.label.startsWith(label) && row.label.includes("with ziyarah"),
    );
    const withoutZiyarah = rows.find(
      (row) =>
        row.label.startsWith(label) && row.label.includes("without ziyarah"),
    );
    const plain = rows.find((row) => row.label === label);

    return {
      label,
      withZiyarah:
        withZiyarah ??
        (plain && !rows.some((row) => row.label.includes("ziyarah"))
          ? plain
          : undefined),
      withoutZiyarah: withoutZiyarah ?? plain,
    };
  });

  return {
    categories,
    hasDual: rows.some((row) => row.label.includes("ziyarah")),
  };
}

function PricingCell({
  row,
  currency,
}: {
  row: TQuotationPricingRow | undefined;
  currency: string;
}) {
  if (!row || row.grossPerPerson <= 0) {
    return <span className="font-bold text-black">X</span>;
  }
  return (
    <span className="font-bold text-black">
      {formatQuotationMoney(row.grossPerPerson, currency)} PP
    </span>
  );
}

function PriceRow({
  label,
  categories,
  currency,
  pick,
}: {
  label: string;
  categories: ReturnType<typeof buildPricingMatrix>["categories"];
  currency: string;
  pick: "withZiyarah" | "withoutZiyarah";
}) {
  return (
    <div
      className="grid grid-cols-5 border-t text-center text-[11px]"
      style={{
        borderColor: "#d4c4a1",
        backgroundColor: UMRAH_PDF_TABLE_CELL,
      }}
    >
      <div className="px-2 py-2 text-left font-bold text-black">{label}</div>
      {categories.map((category) => (
        <div
          key={`${pick}-${category.label}`}
          className="border-l px-2 py-2"
          style={{ borderColor: "#d4c4a1" }}
        >
          <PricingCell row={category[pick]} currency={currency} />
        </div>
      ))}
    </div>
  );
}

export function ClassicUmrahOptionPricing({
  option,
  currency,
  showTransferInstruction,
}: {
  option: TQuotationOption;
  currency: string;
  showTransferInstruction: boolean;
}) {
  const pricingRows = listQuotationPricingRows(option);
  const totalQuoteValue = calculateTotalQuoteValue(option);
  const { categories, hasDual } = buildPricingMatrix(pricingRows);

  return (
    <div className="mt-auto pb-5">
      <div
        className="overflow-hidden rounded-md border"
        style={{
          borderColor: "#d4c4a1",
          backgroundColor: UMRAH_PDF_TABLE_CELL,
        }}
      >
        <div
          className="px-3 py-2 text-center text-[13px] font-bold text-white"
          style={{ backgroundImage: UMRAH_PDF_PILL_GRADIENT }}
        >
          Pricing Information:
        </div>

        <div
          className="grid grid-cols-5 border-t text-center text-[11px] font-bold text-black"
          style={{
            borderColor: "#d4c4a1",
            backgroundColor: UMRAH_PDF_TABLE_CELL,
          }}
        >
          <div className="px-2 py-1.5" />
          {AGE_COLUMNS.map((label) => (
            <div
              key={label}
              className="border-l px-2 py-1.5"
              style={{ borderColor: "#d4c4a1" }}
            >
              {label}
            </div>
          ))}
        </div>

        {hasDual ? (
          <>
            <PriceRow
              label="Per Person"
              categories={categories}
              currency={currency}
              pick="withZiyarah"
            />
            <PriceRow
              label="Per Person(Without Ziarah)"
              categories={categories}
              currency={currency}
              pick="withoutZiyarah"
            />
          </>
        ) : (
          <PriceRow
            label="Per Person"
            categories={categories}
            currency={currency}
            pick="withoutZiyarah"
          />
        )}

        <div
          className="grid grid-cols-5 border-t text-[12px] font-bold text-black"
          style={{ borderColor: "#d4c4a1", backgroundColor: TOTAL_ROW_BG }}
        >
          <div className="col-span-4 px-2 py-2 text-left">Total Quote Value</div>
          <div
            className="border-l px-2 py-2 text-center"
            style={{ borderColor: "#d4c4a1" }}
          >
            {formatQuotationMoney(totalQuoteValue, currency)} PP
          </div>
        </div>

        {showTransferInstruction ? (
          <div
            className="space-y-1 border-t px-3 py-3 text-center text-[10px] italic leading-snug"
            style={{ borderColor: "#d4c4a1", color: "#c00000" }}
          >
            <p className="font-bold not-italic">
              {UMRAH_TRANSFER_INSTRUCTION.title}
            </p>
            <p>{UMRAH_TRANSFER_INSTRUCTION.body}</p>
            <p className="font-semibold">
              {UMRAH_TRANSFER_INSTRUCTION.driversNote}
            </p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
