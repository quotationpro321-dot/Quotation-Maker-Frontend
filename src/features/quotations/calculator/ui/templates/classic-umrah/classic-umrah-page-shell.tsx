import AlsamaLogoSvg from "@/components/common/AlsamaLogoSvg";
import { EXPORT_PAGE_ATTR } from "@/features/quotations/calculator/lib/export-quotation";
import {
  UMRAH_PDF_PILL_BORDER,
  UMRAH_PDF_PILL_GRADIENT,
} from "@/features/quotations/calculator/lib/quotation-classic-umrah-copy";
import {
  QUOTATION_A4_HEIGHT_PX,
  QUOTATION_A4_WIDTH_PX,
} from "@/features/quotations/calculator/lib/quotation-classic-umrah.constants";

import { ClassicUmrahPageFrame } from "./classic-umrah-primitives";

/** Small inset so content stays just clear of the decorative page frame. */
export const CLASSIC_UMRAH_PAGE_MARGIN_PX = 56;
const PAGE_MARGIN_PX = CLASSIC_UMRAH_PAGE_MARGIN_PX;

type TClassicUmrahPageShellProps = {
  children: React.ReactNode;
  /** Optional centered title pill rendered beside the logo. */
  title?: string;
};

/** A4 page chrome shared by classic Umrah content pages. */
export function ClassicUmrahPageShell({
  children,
  title,
}: TClassicUmrahPageShellProps) {
  return (
    <section
      {...{ [EXPORT_PAGE_ATTR]: "" }}
      className="relative flex shrink-0 flex-col overflow-hidden bg-white text-slate-900 shadow-sm"
      style={{ width: QUOTATION_A4_WIDTH_PX, height: QUOTATION_A4_HEIGHT_PX }}
    >
      <ClassicUmrahPageFrame />

      <header
        className="relative z-10 flex shrink-0 items-start justify-between pt-7 pb-3"
        style={{ paddingLeft: PAGE_MARGIN_PX, paddingRight: PAGE_MARGIN_PX }}
      >
        <AlsamaLogoSvg className="h-14 w-auto" />
        {title ? (
          <div className="absolute inset-x-0 top-8 flex justify-center">
            <span
              className="inline-flex items-center rounded-full border px-5 py-1.5 text-[13px] font-bold tracking-wide text-white"
              style={{
                backgroundImage: UMRAH_PDF_PILL_GRADIENT,
                borderColor: UMRAH_PDF_PILL_BORDER,
              }}
            >
              {title}
            </span>
          </div>
        ) : null}
        <div className="w-14 shrink-0" aria-hidden />
      </header>

      <div
        className="relative z-10 flex min-h-0 flex-1 flex-col"
        style={{
          paddingLeft: PAGE_MARGIN_PX,
          paddingRight: PAGE_MARGIN_PX,
          paddingBottom: 28,
        }}
      >
        {children}
      </div>
    </section>
  );
}
