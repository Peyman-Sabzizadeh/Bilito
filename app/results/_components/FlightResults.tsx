"use client";

import { useState } from "react";
import useFlightResults from "../_hooks/useFlightResults";
import EditFlightSearch from "./EditFlightSearch";
import FlightSearchInfo from "./FlightSearchInfo";
import { Spinner } from "@heroui/react";
import FlightFilters from "./FlightFilters";

export default function FlightResults() {
  const [isEditingSearch, setIsEditingSearch] = useState(false);

  const { outboundFlights, returnFlights, searchValues, isLoading, error } =
    useFlightResults();

  const hasOutboundFlights = outboundFlights.length > 0;
  const hasReturnFlights = returnFlights.length > 0;
  const hasFlights = hasOutboundFlights || hasReturnFlights;
  const showEditSearch = isEditingSearch || (!isLoading && !hasFlights);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-30">
        <Spinner size="xl" />
      </div>
    );
  }

  return (
    <div className="flex w-full flex-col">
      {showEditSearch ? (
        <EditFlightSearch
          searchValues={searchValues}
          onSearch={() => setIsEditingSearch(false)}
        />
      ) : (
        <FlightSearchInfo
          searchValues={searchValues}
          error={error}
          setIsEditingSearch={setIsEditingSearch}
        />
      )}
      <FlightFilters />
    </div>
  );
}
