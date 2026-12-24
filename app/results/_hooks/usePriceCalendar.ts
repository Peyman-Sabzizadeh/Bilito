"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/_utils/supabase/client";
import type { SearchValuesProps } from "./useFlightResults";

type PriceMap = Record<string, number | null>;

type PriceCalendarParams = Pick<
  SearchValuesProps,
  "from" | "to" | "flightType" | "cabinClass" | "adult" | "child" | "infant"
>;

const createEmptyPrices = (dates: string[]): PriceMap =>
  Object.fromEntries(dates.map((date) => [date, null]));

export default function usePriceCalendar(
  dates: string[],
  leg: "outbound" | "return",
  searchValues: PriceCalendarParams,
): { prices: PriceMap; isLoading: boolean } {
  const { from, to, flightType, cabinClass, adult, child, infant } =
    searchValues;

  const origin = leg === "outbound" ? from : to;
  const destination = leg === "outbound" ? to : from;

  const datesKey = dates.join(",");
  const requestKey = JSON.stringify([
    datesKey,
    origin,
    destination,
    flightType,
    cabinClass,
    adult,
    child,
    infant,
  ]);

  const [result, setResult] = useState<{
    key: string;
    prices: PriceMap;
  }>({ key: "", prices: {} });

  useEffect(() => {
    const requestedDates = datesKey ? datesKey.split(",") : [];

    if (
      !requestedDates.length ||
      !origin ||
      !destination ||
      !cabinClass ||
      adult < 1
    ) {
      return;
    }

    let isActive = true;

    const fetchPrices = async () => {
      const prices = createEmptyPrices(requestedDates);

      try {
        const supabase = createClient();

        const { data: cities, error: citiesError } = await supabase
          .from("cities")
          .select(
            `
            id,
            name,
            airports:airports!airports_city_id_fkey (
              id
            )
          `,
          )
          .in("name", [origin, destination]);

        if (citiesError) throw citiesError;

        const originCity = cities?.filter((city) => city.name === origin);

        const destinationCity = cities?.filter(
          (city) => city.name === destination,
        );

        if (originCity?.length !== 1 || destinationCity?.length !== 1) {
          throw new Error("شهر مبدأ یا مقصد پیدا نشد.");
        }

        const originAirportIds = originCity[0].airports.map(
          (airport) => airport.id,
        );

        const destinationAirportIds = destinationCity[0].airports.map(
          (airport) => airport.id,
        );

        if (!originAirportIds.length || !destinationAirportIds.length) {
          if (isActive) setResult({ key: requestKey, prices });
          return;
        }

        const { data: flights, error: flightsError } = await supabase
          .from("flights")
          .select(
            `
            flight_date,
            adult_price_toman,
            child_price_toman,
            infant_price_toman
          `,
          )
          .in("origin_airport_id", originAirportIds)
          .in("destination_airport_id", destinationAirportIds)
          .in("flight_date", requestedDates)
          .eq("is_international", flightType === "international")
          .eq("cabin_class", cabinClass)
          .eq("status", "scheduled")
          .gte("available_seats", adult + child);

        if (flightsError) throw flightsError;

        for (const flight of flights ?? []) {
          const totalPrice =
            adult * flight.adult_price_toman +
            child * flight.child_price_toman +
            infant * flight.infant_price_toman;

          const currentPrice = prices[flight.flight_date];

          if (currentPrice === null || totalPrice < currentPrice) {
            prices[flight.flight_date] = totalPrice;
          }
        }

        if (isActive) {
          setResult({ key: requestKey, prices });
        }
      } catch (error) {
        console.error("Price calendar error:", error);

        if (isActive) {
          setResult({ key: requestKey, prices });
        }
      }
    };

    fetchPrices();

    return () => {
      isActive = false;
    };
  }, [
    datesKey,
    requestKey,
    origin,
    destination,
    flightType,
    cabinClass,
    adult,
    child,
    infant,
  ]);

  const canFetch = Boolean(
    datesKey && origin && destination && cabinClass && adult >= 1,
  );
  const isReady = result.key === requestKey;

  return {
    prices: isReady ? result.prices : createEmptyPrices(dates),
    isLoading: canFetch && !isReady,
  };
}
