import { CarFront, Route } from "lucide-react";

import { normalizeCustomIncludedServices } from "@/features/quotations/calculator/lib/quotation-custom-included-services";
import {
  UMRAH_PDF_PILL_BORDER,
  UMRAH_PDF_TABLE_CELL,
  UMRAH_SERVICE_CHECKLIST,
  UMRAH_VISA_NOTE,
} from "@/features/quotations/calculator/lib/quotation-classic-umrah-copy";
import { UMRAH_QUOTATION_ASSETS } from "@/features/quotations/calculator/lib/quotation-classic-umrah.constants";
import {
  isTransferSectionExported,
  isVisaSectionExported,
} from "@/features/quotations/calculator/lib/quotation-section-export";
import type { TQuotationOption } from "@/types/quotation.type";

function GoldCheck({ checked }: { checked: boolean }) {
  return (
    <span
      className="mt-0.5 flex size-[14px] shrink-0 items-center justify-center rounded-full text-[9px] font-bold leading-none"
      style={{
        backgroundColor: checked ? UMRAH_PDF_PILL_BORDER : "transparent",
        border: `1.5px solid ${UMRAH_PDF_PILL_BORDER}`,
        color: "#fff",
      }}
    >
      {checked ? "✓" : ""}
    </span>
  );
}

function VisaStampIcon() {
  return (
    <span
      className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white"
      style={{
        border: `2px solid ${UMRAH_PDF_PILL_BORDER}`,
        boxShadow: `inset 0 0 0 2px #fff, inset 0 0 0 3.5px ${UMRAH_PDF_PILL_BORDER}`,
      }}
      aria-hidden
    >
      <span
        className="text-[9px] leading-none font-bold tracking-wide"
        style={{ color: UMRAH_PDF_PILL_BORDER }}
      >
        VISA
      </span>
    </span>
  );
}

function ChecklistRow({ checked, label }: { checked: boolean; label: string }) {
  return (
    <div className="flex items-start gap-2">
      <GoldCheck checked={checked} />
      <span className="text-[11.5px] leading-snug text-black">{label}</span>
    </div>
  );
}

export function ClassicUmrahOptionServices({
  option,
}: {
  option: TQuotationOption;
}) {
  const showTransfers = isTransferSectionExported(option);
  const showVisa = isVisaSectionExported(option);
  const customIncludedServices = normalizeCustomIncludedServices(
    option.customIncludedServices,
  ).filter((service) => service.label.trim());
  const routes = option.routes.filter((route) => route.from || route.to);
  const visaLines = [
    { pax: option.visaEVW.pax, label: "Saudi EVW Visa" },
    { pax: option.visaUmrah.pax, label: "Saudi Umrah Visa" },
    { pax: option.visaSaudiTourist?.pax ?? 0, label: "Saudi Tourist Visa" },
  ].filter((line) => line.pax > 0);
  const transferTitle = option.vehicleName.trim() || "Full Ground Transfer";

  return (
    <>
      {showTransfers ? (
        <div
          className="relative mb-3"
          style={{
            backgroundColor: UMRAH_PDF_TABLE_CELL,
            maskImage: `url(${UMRAH_QUOTATION_ASSETS.transferFrameMask})`,
            WebkitMaskImage: `url(${UMRAH_QUOTATION_ASSETS.transferFrameMask})`,
            maskSize: "100% 100%",
            WebkitMaskSize: "100% 100%",
            maskRepeat: "no-repeat",
            WebkitMaskRepeat: "no-repeat",
          }}
        >
          <img
            src={UMRAH_QUOTATION_ASSETS.transferFrame}
            alt=""
            aria-hidden
            draggable={false}
            className="pointer-events-none absolute inset-0 z-10 size-full select-none object-fill"
          />
          <div className="relative z-0 grid grid-cols-[1.35fr_1fr] gap-0 px-6 py-6">
            <div
              className="space-y-1.5 border-r border-dashed pr-4"
              style={{ borderColor: UMRAH_PDF_PILL_BORDER }}
            >
              <div className="flex items-center gap-2.5 pb-1">
                <CarFront
                  className="size-10 shrink-0"
                  strokeWidth={2.25}
                  style={{ color: UMRAH_PDF_PILL_BORDER }}
                />
                <div className="leading-tight">
                  <p className="text-lg font-bold tracking-wide text-black uppercase">
                    Transfer
                  </p>
                  <p className="text-[15px] font-bold text-black">
                    {transferTitle}
                  </p>
                </div>
              </div>
              {UMRAH_SERVICE_CHECKLIST.map((service) => (
                <ChecklistRow
                  key={service.id}
                  checked={Boolean(option.includedServices[service.id])}
                  label={service.label}
                />
              ))}
              {customIncludedServices.map((service) => (
                <ChecklistRow
                  key={service.id}
                  checked={service.included}
                  label={service.label.trim()}
                />
              ))}
            </div>

            <div className="space-y-1.5 pl-4">
              <div className="flex items-center gap-2.5 pb-1">
                <Route
                  className="size-7 shrink-0"
                  strokeWidth={2.25}
                  style={{ color: UMRAH_PDF_PILL_BORDER }}
                />
                <p className="text-lg font-bold text-black">Route</p>
              </div>
              {routes.length > 0 ? (
                routes.map((route) => (
                  <ChecklistRow
                    key={route.id}
                    checked
                    label={`${route.from || "—"} - ${route.to || "—"}`}
                  />
                ))
              ) : (
                <p className="text-[11.5px] text-slate-500">Routes not added</p>
              )}
            </div>
          </div>
        </div>
      ) : null}

      {showVisa ? (
        <div
          className="mb-2 space-y-1 rounded border px-3 py-2"
          style={{
            borderColor: UMRAH_PDF_PILL_BORDER,
            backgroundColor: UMRAH_PDF_TABLE_CELL,
          }}
        >
          <div className="flex items-center gap-2.5">
            <VisaStampIcon />
            <p className="text-lg font-bold tracking-wide text-black">VISA</p>
          </div>
          {visaLines.length > 0 ? (
            visaLines.map((line) => (
              <ChecklistRow
                key={line.label}
                checked
                label={`${line.pax} x ${line.label}`}
              />
            ))
          ) : (
            <ChecklistRow checked={false} label="Visa not included" />
          )}
          <p className="text-[10px] leading-snug text-black">
            {UMRAH_VISA_NOTE}
          </p>
        </div>
      ) : null}
    </>
  );
}
