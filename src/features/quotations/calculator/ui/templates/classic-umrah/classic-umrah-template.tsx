import { EXPORT_ROOT_ATTR } from "@/features/quotations/calculator/lib/export-quotation";
import { getCalculatorTypeState } from "@/features/quotations/calculator/lib/quotation-calculator-type-state";
import type { TQuotationTemplateProps } from "@/features/quotations/calculator/lib/quotation-template.types";

import { ClassicUmrahFinalPage } from "./classic-umrah-final-page";
import { ClassicUmrahFlightsPage } from "./classic-umrah-flights-page";
import { ClassicUmrahIntroPage } from "./classic-umrah-intro-page";
import { getOptionPageHotels } from "./classic-umrah-option-hotels-page";
import { ClassicUmrahOptionTransfersPage } from "./classic-umrah-option-transfers-page";

/**
 * Full classic Umrah document:
 * intro → flights → one page per option → final page (notes + payment).
 */
export function ClassicUmrahTemplate(props: TQuotationTemplateProps) {
  const {
    draft,
    option: activeOption,
    currency,
    consultantName = "",
    consultantWhatsapp = "",
    consultantDesignation = "",
  } = props;
  const options = getCalculatorTypeState(draft).options;

  return (
    <div
      {...{ [EXPORT_ROOT_ATTR]: "" }}
      className="mx-auto flex w-fit shrink-0 flex-col gap-0"
    >
      <ClassicUmrahIntroPage />
      <ClassicUmrahFlightsPage option={activeOption} />
      {options.map((option, index) => (
        <ClassicUmrahOptionTransfersPage
          key={option.id}
          option={option}
          optionNumber={index + 1}
          currency={currency}
          hotels={getOptionPageHotels(option)}
        />
      ))}
      <ClassicUmrahFinalPage
        option={activeOption}
        currency={currency}
        consultantName={consultantName}
        consultantWhatsapp={consultantWhatsapp}
        consultantDesignation={consultantDesignation}
      />
    </div>
  );
}
