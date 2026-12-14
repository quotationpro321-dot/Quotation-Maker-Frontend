import Image from "next/image";

import {
  UMRAH_PDF_CREAM,
  UMRAH_PDF_GOLD_BORDER,
  UMRAH_PDF_PILL_BORDER,
  UMRAH_PDF_PILL_GRADIENT,
} from "@/features/quotations/calculator/lib/quotation-classic-umrah-copy";
import {
  QUOTATION_A4_HEIGHT_PX,
  QUOTATION_A4_WIDTH_PX,
  UMRAH_QUOTATION_ASSETS,
} from "@/features/quotations/calculator/lib/quotation-classic-umrah.constants";

export function ClassicUmrahPageFrame() {
  return (
    <img
      src={UMRAH_QUOTATION_ASSETS.pageFrame}
      alt=""
      aria-hidden
      draggable={false}
      className="pointer-events-none absolute inset-0 z-20 size-full select-none object-fill"
      width={QUOTATION_A4_WIDTH_PX}
      height={QUOTATION_A4_HEIGHT_PX}
    />
  );
}

export function ClassicUmrahSectionPill({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`flex justify-center ${className}`}>
      <span
        className="inline-flex items-center rounded-full border px-5 py-1.5 text-[13px] font-bold tracking-wide text-white"
        style={{
          backgroundImage: UMRAH_PDF_PILL_GRADIENT,
          borderColor: UMRAH_PDF_PILL_BORDER,
        }}
      >
        {children}
      </span>
    </div>
  );
}

export function ClassicUmrahCreamPanel({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`overflow-hidden rounded-md border ${className}`}
      style={{
        backgroundColor: UMRAH_PDF_CREAM,
        borderColor: UMRAH_PDF_GOLD_BORDER,
      }}
    >
      {children}
    </div>
  );
}

export function ClassicUmrahIntroCorners() {
  return (
    <>
      <Image
        src={UMRAH_QUOTATION_ASSETS.cornerTopRight}
        alt=""
        aria-hidden
        width={56}
        height={80}
        unoptimized
        className="pointer-events-none absolute top-0 right-0 z-[1] h-auto w-[52px] select-none"
      />
      <Image
        src={UMRAH_QUOTATION_ASSETS.cornerBottomRight}
        alt=""
        aria-hidden
        width={48}
        height={130}
        unoptimized
        className="pointer-events-none absolute right-0 bottom-0 z-[1] h-auto w-[44px] select-none"
      />
    </>
  );
}
