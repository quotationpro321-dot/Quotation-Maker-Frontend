import Image from "next/image";

import AlsamaLogoSvg from "@/components/common/AlsamaLogoSvg";
import { EXPORT_PAGE_ATTR } from "@/features/quotations/calculator/lib/export-quotation";
import {
  UMRAH_PDF_GOLD_BORDER,
  UMRAH_PDF_TEAL,
} from "@/features/quotations/calculator/lib/quotation-classic-umrah-copy";
import {
  QUOTATION_A4_HEIGHT_PX,
  QUOTATION_A4_WIDTH_PX,
  UMRAH_INTRO_COLLAGE_SIZE_PX,
  UMRAH_INTRO_CONTENT_WIDTH_PX,
  UMRAH_INTRO_PAGE_MARGIN_PX,
  UMRAH_INTRO_PARAGRAPHS,
  UMRAH_QUOTATION_ASSETS,
} from "@/features/quotations/calculator/lib/quotation-classic-umrah.constants";

import { ClassicUmrahIntroCorners } from "./classic-umrah-primitives";

export function ClassicUmrahIntroPage() {
  const pageMargin = {
    paddingLeft: UMRAH_INTRO_PAGE_MARGIN_PX,
    paddingRight: UMRAH_INTRO_PAGE_MARGIN_PX,
  };

  return (
    <section
      {...{ [EXPORT_PAGE_ATTR]: "" }}
      className="relative flex shrink-0 flex-col overflow-hidden bg-white text-slate-900 shadow-sm"
      style={{
        width: QUOTATION_A4_WIDTH_PX,
        height: QUOTATION_A4_HEIGHT_PX,
      }}
    >
      <ClassicUmrahIntroCorners />

      <header
        className="relative z-10 flex shrink-0 items-center justify-between pt-8 pb-5"
        style={{
          ...pageMargin,
          paddingRight: UMRAH_INTRO_PAGE_MARGIN_PX + 36,
        }}
      >
        <p
          className="font-serif text-[18px] leading-none text-slate-900"
          dir="rtl"
          lang="ar"
        >
          السلام عليكم
        </p>
        <AlsamaLogoSvg className="h-14 w-auto" />
      </header>

      <div className="relative z-10 shrink-0 space-y-0 pb-3" style={pageMargin}>
        {UMRAH_INTRO_PARAGRAPHS.map((paragraph, index) => (
          <div key={paragraph.slice(0, 40)}>
            <p className="text-justify text-[13px] leading-[1.55] text-slate-800">
              {paragraph}
            </p>
            {index < UMRAH_INTRO_PARAGRAPHS.length - 1 ? (
              <div
                className="my-3 h-px w-full"
                style={{ backgroundColor: UMRAH_PDF_GOLD_BORDER }}
              />
            ) : null}
          </div>
        ))}
      </div>

      <div
        className="relative z-10 mt-auto flex shrink-0 justify-center pb-10 pt-2"
        style={pageMargin}
      >
        {/* Dual-color frame: teal outer + gold inner (staggered on right/bottom). */}
        <div
          className="relative"
          style={{
            maxWidth: UMRAH_INTRO_CONTENT_WIDTH_PX,
            paddingRight: 3,
            paddingBottom: 3,
          }}
        >
          <div
            className="absolute inset-0"
            style={{
              border: `1.5px solid ${UMRAH_PDF_TEAL}`,
            }}
            aria-hidden
          />
          <div
            className="relative"
            style={{
              marginTop: 3,
              marginLeft: 3,
              marginRight: 0,
              marginBottom: 0,
              border: `1.5px solid ${UMRAH_PDF_GOLD_BORDER}`,
              backgroundColor: "#fff",
              padding: 2,
            }}
          >
            <Image
              src={UMRAH_QUOTATION_ASSETS.experienceCollage}
              alt="Umrah experience collage"
              width={UMRAH_INTRO_COLLAGE_SIZE_PX}
              height={UMRAH_INTRO_COLLAGE_SIZE_PX}
              unoptimized
              className="block h-auto max-w-full"
              style={{
                width: UMRAH_INTRO_COLLAGE_SIZE_PX,
                height: UMRAH_INTRO_COLLAGE_SIZE_PX,
                maxWidth: "100%",
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
