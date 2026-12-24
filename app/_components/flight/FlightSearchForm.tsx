"use client";

import FlightType from "./components/FlightType";
import { Form, Separator } from "@heroui/react";
import TripType from "./components/TripType";
import LocationSearch from "./components/LocationSearch";
import SwitchLocationButton from "./components/SwitchLocationButton";
import FlightDatePicker from "./components/FlightDatePicker";
import FlightDateRangePicker from "./components/FlightDateRangePicker";
import PassengerSelector from "./components/PassengerSelector";
import CabinClass from "./components/CabinClass";
import SearchButton from "./components/SearchButton";
import useFlightSearchSubmit from "@/_hooks/useFlightSearchSubmit";
import { useState } from "react";
import useCities from "@/_hooks/useCities";

type FlightSearchFormProps = {
  onSearch?: () => void;
};

export default function FlightSearchForm({ onSearch }: FlightSearchFormProps) {
  const { cities } = useCities();
  const { handleSearchSubmit, isLoading } = useFlightSearchSubmit(cities);

  const [submitAttempted, setSubmitAttempted] = useState(false);
  const onSubmit = (event: React.SyntheticEvent<HTMLFormElement>) => {
    setSubmitAttempted(true);
    const isValid = handleSearchSubmit(event);
    if (isValid) {
      onSearch?.();
    }
  };
  const props = { submitAttempted, isLoading };
  return (
    <div className="md:border-gray-2 relative max-md:pt-4 md:-mt-28 md:rounded-lg md:border md:bg-white md:p-6 md:pb-8 md:shadow-lg">
      <Form onSubmit={onSubmit}>
        <FlightType cities={cities} />
        <Separator className="-mt-0.5 h-0.5" />
        <TripType />
        <div className="flex w-full flex-col items-center gap-4 pt-6 md:flex-row md:pt-8">
          <div className="flex w-full flex-2 flex-col gap-4 md:flex-row md:items-center md:gap-1">
            <LocationSearch location="مبدا" {...props} cities={cities} />
            <SwitchLocationButton />
            <LocationSearch location="مقصد" {...props} cities={cities} />
          </div>
          <FlightDatePicker {...props} />
          <FlightDateRangePicker {...props} />
          <PassengerSelector {...props} />
          <CabinClass {...props} />
          <SearchButton isLoading={isLoading} />
        </div>
      </Form>
    </div>
  );
}
