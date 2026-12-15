import {
  FaEnvelope,
  FaFacebookF,
  FaInstagram,
  FaPhone,
  FaStar,
  FaTiktok,
  FaWhatsapp,
} from "react-icons/fa6";

import AlsamaLogoSvg from "@/components/common/AlsamaLogoSvg";
import {
  UMRAH_CONSULTANT,
  UMRAH_PDF_TEAL,
} from "@/features/quotations/calculator/lib/quotation-classic-umrah-copy";

function ContactRow({
  icon,
  text,
}: {
  icon: React.ReactNode;
  text: string;
}) {
  return (
    <div className="flex items-center gap-3 text-[13px] text-slate-900">
      <span
        className="flex size-7 items-center justify-center rounded-full border text-[13px]"
        style={{ borderColor: UMRAH_PDF_TEAL, color: UMRAH_PDF_TEAL }}
      >
        {icon}
      </span>
      {text}
    </div>
  );
}

function TrustpilotBadge() {
  return (
    <div className="flex flex-col items-start gap-1">
      <p className="text-[11px] font-bold text-slate-900">Rated Excellent</p>
      <div className="flex gap-px" aria-label="Rated 4.5 out of 5 on Trustpilot">
        {Array.from({ length: 4 }, (_, index) => (
          <span
            key={index}
            className="flex size-4 items-center justify-center bg-[#00b67a]"
          >
            <FaStar className="size-2.5 text-white" />
          </span>
        ))}
        <span className="relative flex size-4 items-center justify-center bg-[#dcdce6]">
          <span className="absolute inset-y-0 left-0 w-1/2 bg-[#00b67a]" />
          <FaStar className="relative size-2.5 text-white" />
        </span>
      </div>
      <p className="flex items-center gap-1 text-[11px] font-bold text-slate-900">
        <FaStar className="size-3 text-[#00b67a]" /> Trustpilot
      </p>
    </div>
  );
}

export function ClassicUmrahContactFooter({
  consultantName,
  consultantWhatsapp,
  consultantDesignation,
}: {
  consultantName: string;
  consultantWhatsapp: string;
  consultantDesignation: string;
}) {
  const whatsappText = consultantWhatsapp.trim() || "WhatsApp number not set";
  const designationText =
    consultantDesignation.trim() || UMRAH_CONSULTANT.title;
  return (
    <div className="mt-auto">
      <div className="flex items-center justify-between gap-6 px-2 pt-8 pb-5">
        <div className="py-2 pl-1 pr-6">
          <p className="font-serif text-[22px] tracking-wide text-slate-900">
            {consultantName}
          </p>
          <p className="text-[12px] font-semibold tracking-wide text-slate-700">
            {designationText}
          </p>
        </div>

        <div className="space-y-2.5">
          <ContactRow icon={<FaWhatsapp />} text={whatsappText} />
          <ContactRow icon={<FaPhone />} text={UMRAH_CONSULTANT.phone} />
          <ContactRow icon={<FaEnvelope />} text={UMRAH_CONSULTANT.email} />
        </div>

        <div className="flex flex-col items-center gap-1">
          <AlsamaLogoSvg className="h-16 w-auto" />
          <TrustpilotBadge />
        </div>
      </div>

      <div
        className="flex items-center justify-between px-6 py-2.5"
        style={{ backgroundColor: UMRAH_PDF_TEAL }}
      >
        <p className="text-[12px] font-semibold text-white">
          {UMRAH_CONSULTANT.website}
        </p>
        <div className="flex items-center gap-2 text-white">
          <FaFacebookF className="size-3.5" />
          <FaInstagram className="size-3.5" />
          <FaEnvelope className="size-3.5" />
          <FaTiktok className="size-3.5" />
        </div>
      </div>
    </div>
  );
}
