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
const GRID_BORDER = "#e0cfaa";
const TOTAL_ROW_BG = "#efe2c4";
const PRICE_GRID = "grid-cols-[3.4fr_repeat(4,1fr)]";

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
      {formatQuotationMoney(row.grossPerPerson, currency)}
      <span className="text-[9px] font-bold">pp</span>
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
      className={`grid ${PRICE_GRID} border-t text-center text-[12px] leading-tight`}
      style={{
        borderColor: GRID_BORDER,
        backgroundColor: UMRAH_PDF_TABLE_CELL,
      }}
    >
      <div className="px-3 py-1.5 text-left font-bold whitespace-nowrap text-black">
        {label}
      </div>
      {categories.map((category) => (
        <div
          key={`${pick}-${category.label}`}
          className="border-l px-2 py-1.5"
          style={{ borderColor: GRID_BORDER }}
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
    <div className="mt-auto">
      <div
        className="overflow-hidden rounded border"
        style={{
          borderColor: GRID_BORDER,
          backgroundColor: UMRAH_PDF_TABLE_CELL,
        }}
      >
        <div
          className="px-3 py-2 text-center text-[15px] font-bold text-white"
          style={{ backgroundImage: UMRAH_PDF_PILL_GRADIENT }}
        >
          Pricing Information:
        </div>

        <div
          className={`grid ${PRICE_GRID} border-t text-center text-[12px] font-bold text-black`}
          style={{
            borderColor: GRID_BORDER,
            backgroundColor: UMRAH_PDF_TABLE_CELL,
          }}
        >
          <div className="px-3 py-2" />
          {AGE_COLUMNS.map((label) => (
            <div
              key={label}
              className="border-l px-2 py-2"
              style={{ borderColor: GRID_BORDER }}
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
          className={`grid ${PRICE_GRID} border-t text-[12px] font-bold text-black`}
          style={{ borderColor: GRID_BORDER, backgroundColor: TOTAL_ROW_BG }}
        >
          <div className="px-3 py-1.5 text-right">Total Quote Value</div>
          <div
            className="border-l px-2 py-1.5 text-center"
            style={{ borderColor: GRID_BORDER }}
          >
            {formatQuotationMoney(totalQuoteValue, currency)}
            <span className="text-[9px]">pp</span>
          </div>
          <div className="border-l" style={{ borderColor: GRID_BORDER }} />
          <div className="border-l" style={{ borderColor: GRID_BORDER }} />
          <div className="border-l" style={{ borderColor: GRID_BORDER }} />
        </div>

        {showTransferInstruction ? (
          <div
            className="space-y-0.5 border-t px-4 py-1.5 text-center text-[10px] italic leading-tight"
            style={{ borderColor: GRID_BORDER, color: "#c00000" }}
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
