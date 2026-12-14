import { baseApi } from "@/redux/baseApi";
import { normalizeParseItineraryResponse } from "@/features/flight-converter/lib/apply-reference-data";
import type {
  ParseItineraryRequest,
  ParseItineraryResponse,
} from "@/features/flight-converter/types/flight-converter.types";
import type {
  IAirlineReference,
  IAirportReference,
  TCreateAirlinePayload,
  TCreateAirportPayload,
} from "@/features/flight-converter/types/flight-reference.types";
import type { IResponse } from "@/types";

const FLIGHT_CONVERTER_URL = "/flight-converter";

function buildAirlineFormData({
  iata,
  name,
  country,
  logo,
}: TCreateAirlinePayload): FormData {
  const formData = new FormData();
  formData.append("iata", iata);
  formData.append("name", name);
  if (country) formData.append("country", country);
  if (logo) formData.append("logo", logo);
  return formData;
}

export const flightConverterApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    parseItinerary: builder.mutation<
      IResponse<ParseItineraryResponse>,
      ParseItineraryRequest
    >({
      query: (body) => ({
        url: `${FLIGHT_CONVERTER_URL}/parse`,
        method: "POST",
        data: body,
      }),
      transformResponse: (response: IResponse<ParseItineraryResponse>) => ({
        ...response,
        data: normalizeParseItineraryResponse(response.data),
      }),
      invalidatesTags: ["Dashboard"],
    }),
    createAirline: builder.mutation<
      IResponse<IAirlineReference>,
      TCreateAirlinePayload
    >({
      query: (payload) => ({
        url: `${FLIGHT_CONVERTER_URL}/airlines`,
        method: "POST",
        data: buildAirlineFormData(payload),
      }),
    }),
    createAirport: builder.mutation<
      IResponse<IAirportReference>,
      TCreateAirportPayload
    >({
      query: (body) => ({
        url: `${FLIGHT_CONVERTER_URL}/airports`,
        method: "POST",
        data: body,
      }),
    }),
  }),
});

export const {
  useParseItineraryMutation,
  useCreateAirlineMutation,
  useCreateAirportMutation,
} = flightConverterApi;
