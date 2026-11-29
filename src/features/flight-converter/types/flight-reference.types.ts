/** Codes found in the itinerary that have no record in the reference database. */
export interface IMissingReferences {
  airlineCodes: string[];
  airportCodes: string[];
}

export interface IAirlineReference {
  iata: string;
  name: string;
  country?: string;
  logoUrl: string;
}

export interface IAirportReference {
  iata: string;
  name: string;
  city?: string;
  country?: string;
}

export type TCreateAirlinePayload = {
  iata: string;
  name: string;
  country?: string;
  logo?: File | null;
};

export type TCreateAirportPayload = {
  iata: string;
  name: string;
  city?: string;
  country?: string;
};
