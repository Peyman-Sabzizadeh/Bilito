"use client";

import { useEffect, useRef, useState } from "react";
import { createClient } from "@/_utils/supabase/client";
import { useSearchParams } from "next/navigation";
import type { CabinClassValue } from "@/_types/cabinClass";
import { toast } from "@heroui/react";
import { addGuestSearchHistory } from "@/_utils/searchHistory";
import { useAuth } from "@/_providers/AuthProvider";

const FLIGHT_SELECT = `
  id,
  airline_id,
  origin_airport_id,
  destination_airport_id,
  flight_code,
  flight_date,
  departure_time,
  arrival_time,
  duration_minutes,
  is_international,
  trip_type,
  aircraft_type,
  baggage_kg,
  adult_price_toman,
  child_price_toman,
  infant_price_toman,
  available_seats,
  total_seats,
  status,
  cabin_class,
  airline:airlines!flights_airline_id_fkey (
    id,
    name,
    name_en,
    logo_url,
    iata_code
  ),
  origin_airport:airports!flights_origin_airport_id_fkey (
    id,
    name,
    name_en,
    iata_code,
    city:cities!airports_city_id_fkey (
      id,
      name,
      name_en,
      country,
      country_en
    )
  ),
  destination_airport:airports!flights_destination_airport_id_fkey (
    id,
    name,
    name_en,
    iata_code,
    city:cities!airports_city_id_fkey (
      id,
      name,
      name_en,
      country,
      country_en
    )
  )
`;

type SupabaseClient = ReturnType<typeof createClient>;

type FlightLegParams = {
  originAirportIds: number[];
  destinationAirportIds: number[];
  flightDate: string;
  isInternational: boolean;
  cabinClass: CabinClassValue;
  seatsRequired: number;
};

async function fetchFlightLeg(
  supabase: SupabaseClient,
  {
    originAirportIds,
    destinationAirportIds,
    flightDate,
    isInternational,
    cabinClass,
    seatsRequired,
  }: FlightLegParams,
) {
  const { data, error } = await supabase
    .from("flights")
    .select(FLIGHT_SELECT)
    .in("origin_airport_id", originAirportIds)
    .in("destination_airport_id", destinationAirportIds)
    .eq("flight_date", flightDate)
    .eq("is_international", isInternational)
    .eq("cabin_class", cabinClass)
    .eq("status", "scheduled")
    .gte("available_seats", seatsRequired)
    .order("departure_time", { ascending: true });

  if (error) throw error;

  return data ?? [];
}

type FlightSearchRows = Awaited<ReturnType<typeof fetchFlightLeg>>;

export type FlightSearchItem = FlightSearchRows[number];

export type SearchValuesProps = {
  flightType: "domestic" | "international";
  tripType: "one-way" | "round-trip" | "multi-city";
  from: string;
  to: string;
  departureDate: string;
  returnDate: string;
  adult: number;
  child: number;
  infant: number;
  cabinClass: CabinClassValue | null;
};

export default function useFlightResults() {
  const searchParams = useSearchParams();
  const { user } = useAuth();
  const lastRecordedSearch = useRef<string | null>(null);

  const initialSearchValues: SearchValuesProps = {
    flightType: "international",
    tripType: "one-way",
    from: "",
    to: "",
    departureDate: "",
    returnDate: "",
    adult: 0,
    child: 0,
    infant: 0,
    cabinClass: null,
  };

  const [searchValues, setSearchValues] = useState(initialSearchValues);
  const [outboundFlights, setOutboundFlights] = useState<FlightSearchRows>([]);
  const [returnFlights, setReturnFlights] = useState<FlightSearchRows>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    const searchFlights = async () => {
      setIsLoading(true);
      setError(null);
      setOutboundFlights([]);
      setReturnFlights([]);

      try {
        const flightType = searchParams.get("flightType");
        const tripType = searchParams.get("tripType");
        const origin = searchParams.get("from");
        const destination = searchParams.get("to");
        const departureDate = searchParams.get("departureDate");
        const returnDate = searchParams.get("returnDate");
        const cabinClass = searchParams.get(
          "cabinClass",
        ) as CabinClassValue | null;

        const adult = Number(searchParams.get("adult"));
        const child = Number(searchParams.get("child"));
        const infant = Number(searchParams.get("infant"));

        setSearchValues({
          flightType:
            (flightType as SearchValuesProps["flightType"]) ?? "international",
          tripType: (tripType as SearchValuesProps["tripType"]) ?? "one-way",
          from: origin ?? "",
          to: destination ?? "",
          departureDate: departureDate ?? "",
          returnDate: returnDate ?? "",
          adult,
          child,
          infant,
          cabinClass,
        });

        const isOneWay = tripType === "one-way";
        const isRoundTrip = tripType === "round-trip";

        if (!isOneWay && !isRoundTrip) {
          throw new Error("نوع سفر پشتیبانی نمی‌شود.");
        }

        if (!origin || !destination || !departureDate || !cabinClass) {
          throw new Error("اطلاعات جستجو کامل نیست.");
        }

        if (origin === destination) {
          throw new Error("مبدأ و مقصد نمی‌توانند یکسان باشند.");
        }

        if (
          ![adult, child, infant].every(Number.isInteger) ||
          adult < 1 ||
          child < 0 ||
          infant < 0 ||
          infant > adult
        ) {
          throw new Error("تعداد مسافران معتبر نیست.");
        }

        if (isRoundTrip && (!returnDate || returnDate <= departureDate)) {
          throw new Error("تاریخ رفت و برگشت معتبر نیست.");
        }

        if (isOneWay && returnDate) {
          throw new Error("سفر یک طرفه نباید تاریخ برگشت داشته باشد.");
        }

        if (flightType !== "domestic" && flightType !== "international") {
          throw new Error("نوع پرواز معتبر نیست.");
        }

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

        const originCities = (cities ?? []).filter(
          (city) => city.name === origin,
        );

        const destinationCities = (cities ?? []).filter(
          (city) => city.name === destination,
        );

        if (originCities.length !== 1 || destinationCities.length !== 1) {
          throw new Error("شهر مبدأ یا مقصد پیدا نشد یا نام آن تکراری است.");
        }

        const originAirportIds = originCities[0].airports.map(
          (airport) => airport.id,
        );

        const destinationAirportIds = destinationCities[0].airports.map(
          (airport) => airport.id,
        );

        if (!originAirportIds.length || !destinationAirportIds.length) {
          throw new Error("برای شهر مبدأ یا مقصد فرودگاهی پیدا نشد.");
        }

        const searchKey = JSON.stringify([flightType, origin, destination]);

        if (lastRecordedSearch.current !== searchKey) {
          lastRecordedSearch.current = searchKey;

          try {
            if (!user) {
              addGuestSearchHistory({
                flightType,
                from: origin,
                to: destination,
              });
            } else {
              const { data: lastSearch, error: historyError } = await supabase
                .from("search_history")
                .select("flight_type, from_city, to_city")
                .eq("user_id", user.id)
                .order("created_at", { ascending: false })
                .limit(1)
                .maybeSingle();

              if (historyError) throw historyError;

              const isDuplicate =
                lastSearch?.flight_type === flightType &&
                lastSearch?.from_city === origin &&
                lastSearch?.to_city === destination;

              if (!isDuplicate) {
                const { error } = await supabase.from("search_history").insert({
                  user_id: user.id,
                  flight_type: flightType,
                  from_city: origin,
                  to_city: destination,
                });

                if (error) throw error;
              }
            }
          } catch (error) {
            console.error("Failed to save search history:", error);
          }
        }

        const commonParams = {
          isInternational: flightType === "international",
          cabinClass,
          seatsRequired: adult + child,
        };

        const [outboundResults, returnResults] = await Promise.all([
          fetchFlightLeg(supabase, {
            ...commonParams,
            originAirportIds,
            destinationAirportIds,
            flightDate: departureDate,
          }),

          isRoundTrip
            ? fetchFlightLeg(supabase, {
                ...commonParams,
                originAirportIds: destinationAirportIds,
                destinationAirportIds: originAirportIds,
                flightDate: returnDate!,
              })
            : Promise.resolve<FlightSearchRows>([]),
        ]);

        if (isMounted) {
          setOutboundFlights(outboundResults);
          setReturnFlights(returnResults);

          const noOutbound = outboundResults.length === 0;
          const noReturn = isRoundTrip && returnResults.length === 0;

          if (noOutbound && (isOneWay || noReturn)) {
            throw new Error("پروازی با این مشخصات یافت نشد.");
          } else if (noOutbound) {
            toast.danger("پرواز رفتی پیدا نشد.");
          } else if (noReturn) {
            toast.danger("پرواز برگشتی پیدا نشد.");
          }
        }
      } catch (error) {
        console.error("Flight search error:", error);

        if (isMounted) {
          const message =
            error instanceof Error
              ? error.message
              : "در جستجوی پروازها خطایی رخ داد. لطفاً دوباره تلاش کنید.";

          setError(message);
          toast.danger(message);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    searchFlights();

    return () => {
      isMounted = false;
    };
  }, [searchParams, user]);

  return {
    searchValues,
    outboundFlights,
    returnFlights,
    isLoading,
    error,
  };
}
