"use client";

import { useRouter } from "next/navigation";
import { useFlightSearch } from "@/_store/flightSearchStore";
import type { City } from "./useCities";
import { useState } from "react";
import { toast } from "@heroui/react";

export default function useFlightSearchSubmit(cities: City[]) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const handleSearchSubmit = (event: React.SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();

    const {
      flightType,
      tripType,
      origin,
      destination,
      departureDate,
      rangeDate,
      passengers,
      cabinClass,
    } = useFlightSearch.getState();

    const { adult, child, infant } = passengers;

    if (tripType === "multi-city") return false;

    if (!origin || !destination || !cabinClass) return false;

    const originCity = cities.find((city) => city.name === origin);
    const destinationCity = cities.find((city) => city.name === destination);

    if (!originCity || !destinationCity) {
      toast.danger("اطلاعات شهرها در دسترس نیست. لطفاً دوباره تلاش کنید.");
      return false;
    }

    const isOriginIran = originCity.country === "ایران";
    const isDestinationIran = destinationCity.country === "ایران";

    if (flightType === "domestic" && (!isOriginIran || !isDestinationIran)) {
      toast.danger("برای پرواز داخلی، مبدأ و مقصد باید هر دو در ایران باشند.");
      return false;
    }

    if (flightType === "international" && isOriginIran && isDestinationIran) {
      toast.danger(
        "برای پرواز خارجی، حداقل یکی از شهرها باید خارج از ایران باشد.",
      );
      return false;
    }

    const isOneWay = tripType === "one-way";
    const isRoundTrip = tripType === "round-trip";

    const departureDateValue = isOneWay
      ? departureDate?.toString()
      : rangeDate?.start.toString();

    const returnDateValue = isRoundTrip ? rangeDate?.end.toString() : undefined;

    if (!departureDateValue || (isRoundTrip && !returnDateValue)) {
      return false;
    }

    const params = new URLSearchParams({
      flightType,
      tripType,
      from: origin,
      to: destination,
      departureDate: departureDateValue,
      adult: String(adult),
      child: String(child),
      infant: String(infant),
      cabinClass,
    });

    if (returnDateValue) {
      params.set("returnDate", returnDateValue);
    }

    setIsLoading(true);
    router.push(`/results?${params.toString()}`);

    return true;
  };

  return {
    handleSearchSubmit,
    isLoading,
  };
}
